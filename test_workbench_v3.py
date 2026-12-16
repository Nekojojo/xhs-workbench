import unittest
from unittest.mock import patch
import datetime as dt
from collections import Counter
from workbench_v3 import roster,shortlist,accept_observations,clean_library,verify,TYPES,ROOT
from simple_v3 import compact

DAY=dt.date(2026,12,16)
def uid(i):return '%024x'%i
def profile(i):
    return dict(uid=uid(i),name='样例'+str(i),group=DAY.weekday(),type='KOS')
def sample(i,author=1,**kwargs):
    result=dict(id=uid(i),profileId=uid(author),author='样例'+str(author),link='https://www.xiaohongshu.com/explore/'+uid(i),
        title='读懂基金费率 第'+str(i)+'讲',likes=150,category='科普',publishedAt='2026-12-14T09:00:00+08:00',observedAt='2026-12-16T08:00:00+08:00')
    return {**result,**kwargs}

class Tests(unittest.TestCase):
    def setUp(self):
        self.pool={uid(i):profile(i) for i in range(1,31)}
    def selected(self,rows,seen=()):
        return shortlist(rows,DAY,self.pool,{},seen)[0]
    def test_rotation(self):
        pool,_=roster({'accounts':[]})
        groups=Counter(x['group'] for x in pool.values())
        self.assertEqual(set(groups),set(range(7)))
        self.assertLessEqual(max(groups.values())-min(groups.values()),1)
    def test_exclusion(self):
        rows=[dict(name=str(i),url='x/'+uid(i),kind='KOS',rotation=g) for i,g in [(1,0),(2,None)]]
        with patch('workbench_v3.accounts',return_value=rows):
            pool,aliases=roster(dict(accounts=[profile(i) for i in range(1,5)],exclude=[dict(uid=uid(3))]))
        self.assertEqual(set(pool),{uid(1),uid(4)})
        self.assertEqual(aliases['样例1'],uid(1))
    def test_metrics(self):
        a,b=self.selected([sample(1,collects=0,collectsSource='observed'),sample(2,collects=105)])
        self.assertEqual(a['collects'],0)
        self.assertIsNone(b['collects'])
    def test_newest(self):
        rows=[sample(1),sample(1,likes=186,observedAt='2026-12-16T10:00:00+08:00')]
        self.assertEqual([x['likes'] for x in self.selected(rows)],[186])
        self.assertEqual(clean_library(rows)[0]['likes'],186)
        self.assertFalse(self.selected([sample(1,lastUsed='2026-12-09')]+rows))
        self.assertFalse(self.selected(rows,[uid(1)]))
    def test_filter(self):
        for t in ['端午消费赛道怎么看，基金收益','机构看好ETF','收盘看股票','打新股知识','如何看待议息对基金的影响','节日出行攻略']:
            self.assertFalse(self.selected([sample(1,title=t)]))
        for bad in [dict(likes=99),dict(profileId=uid(99)),dict(publishedAt=None),dict(link='https://example.org')]:
            self.assertFalse(self.selected([sample(1,**bad)]))
    def test_history(self):
        self.assertEqual(self.selected([sample(1,observedAt=None)])[0]['sampleKind'],'历史参考')
        self.assertEqual(self.selected([sample(1)])[0]['sampleKind'],'当日观测')
        self.assertEqual(len(self.selected([sample(i) for i in range(1,8)])),2)
    def test_capacity(self):
        for i in range(1,5):
            self.pool[uid(i)].update(name='示例证券'+str(i),type='专业号')
        rows=[sample(i,i) for i in range(1,31)]
        result=self.selected(rows)
        self.assertEqual(len(result),20)
        self.assertEqual(sum(r['platform']=='券商案例' for r in result),4)
        self.assertEqual(result,self.selected(rows[::-1]))
    def test_authorized_batch(self):
        self.pool[uid(2)]['group']=6
        kept,dropped=accept_observations([sample(1),sample(2,2),sample(3,observedAt='无效'),sample(4,publishedAt='2026-12-16T09:00:00+08:00')],DAY,self.pool)
        self.assertEqual(len(kept),1)
        self.assertEqual(sum(dropped.values()),3)
    def test_sources(self):
        hs=[dict(id=i,source='东方财富妙想' if i>20 else '样例',mx=i>20,biz='券商案例',tier='一级' if i<=8 else '二级' if i<=24 else '常青',framework='教程') for i in range(1,31)]
        ts=[dict(eduCategory='投教' if i else '券商案例',framework=TYPES[i%6]) for i in range(10)]
        vs=[dict(platform='券商案例' if i<4 else '小红书',category='攻略') for i in range(20)]
        d=dict(hotspots=hs,topicPlans=ts,viralContent=vs)
        self.assertFalse(verify(d))
        hs[20]['mx']=False
        self.assertTrue(verify(d))
    def test_compact(self):
        s=compact((ROOT/'simple/index.html').read_text(encoding='utf-8-sig'),(ROOT/'index.html').read_text(encoding='utf-8-sig'))
        self.assertIn('简易版3.0 试用',s)
        self.assertIn('function wbSample(',s)
        self.assertIn("nav(\\'viral\\')",s)
if __name__=='__main__':unittest.main()
