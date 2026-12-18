/* 六种虚拟物料与原始报价均为自拟。此文件只给界面提供数据，核算引擎不读取它。 */
(function(root){
  'use strict';
  const price=(sku,name,unit,price)=>({sku,name,unit,price});
  const need=(spot,place,sku,qty,w='',h='',u='')=>({spot,place,sku,w,h,u,qty});
  const quote=(spot,sku,qty,price,tax,total,w='',h='',u='')=>({spot,sku,unit:u?'㎡':'件',w,h,u,qty,price,tax,total});
  const fair = {
    name:'江畔创意市集 · 活动搭建',rate:'6',
    prices:[
      price('M01','桁架喷绘','㎡','85.00'),price('M02','导视立牌','件','168.00'),
      price('M03','写真背板','㎡','95.50'),price('M04','舞台地毯','㎡','38.00'),
      price('M05','折叠展架','件','125.00'),price('M06','亚克力桌牌','件','28.80')
    ],
    needs:[
      need('A01','入口门头','M01','1','6','2.4','m'),need('A01','入口门头','M02','4'),
      need('A02','签到台','M03','1','3200','2400','mm'),need('B01','主舞台','M01','1','8','3.5','m'),
      need('B01','主舞台','M04','1','8','5','m'),need('B02','市集摊位','M05','18'),
      need('C01','互动区','M03','3','1500','2000','mm'),need('C02','休息区','M06','12')
    ]
  };
  const correct = {...fair,quotes:[
    quote('A01','M01','1','85.00','73.44','1297.44','6000','2400','mm'),
    quote('A01','M02','4','168.00','40.32','712.32'),
    quote('A02','M03','1','95.50','44.01','777.45','3200','2400','mm'),
    quote('B01','M01','1','85.00','142.80','2522.80','8','3.5','m'),
    quote('B01','M04','1','38.00','91.20','1611.20','8','5','m'),
    quote('B02','M05','18','125.00','135.00','2385.00'),
    quote('C01','M03','3','95.50','51.57','911.07','1500','2000','mm'),
    quote('C02','M06','12','28.80','20.74','366.34')
  ],declared:{total:'10583.62',upper:'壹万零伍佰捌拾叁元陆角贰分'}};
  const review = {...fair, quotes:[
    quote('A01','M01','1','85.00','73.44','1297.44','6000','2400','mm'),
    quote('A02','M03','1','95.50','48.13','850.33','3500','2400','mm'),
    quote('B01','M01','1','89.00','149.52','2641.52','8','3.5','m'),
    quote('B01','M04','1','38.00','91.20','1611.20','8','5','m'),
    quote('B02','M05','18','125.00','135.00','2385.00'),
    quote('B02','M05','18','125.00','135.00','2385.00'),
    quote('C01','M03','3','95.50','58.57','918.07','1500','2000','mm'),
    quote('C02','M06','12','28.80','20.74','366.34')
  ],declared:{total:'12454.90',upper:'壹万贰仟肆佰伍拾肆元玖角'}};
  const board = {
    name:'展板制作 · 面积计价', rate:'6',
    prices:[price('P01','展板','㎡','50')],
    needs:[need('D01','展区','P01','2','2','3','m')],
    quotes:[quote('D01','P01','2','50','36.00','636.00','2','3','m')],
    declared:{total:'636.00',upper:'陆佰叁拾陆元整'}
  };
  const combined = {
    name:'展板与支架 · 混合计价', rate:'6',
    prices:[price('P01','展板','㎡','35'),price('P02','支架','件','80')],
    needs:[need('D01','展区','P01','2','3','2','m'),need('D01','展区','P02','3')],
    quotes:[quote('D01','P01','2','35','25.20','445.20','3000','2000','mm'),quote('D01','P02','3','80','14.40','254.40')],
    declared:{total:'699.60',upper:'陆佰玖拾玖元陆角'}
  };
  const blank={name:'新建物料报价',rate:'6',prices:[],needs:[],quotes:[],declared:{total:'',upper:''}};
  const samples={review,correct,board,combined,blank};
  if (typeof module==='object' && module.exports) module.exports=samples;
  else root.ChiSamples=samples;
})(globalThis);
