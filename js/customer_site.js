const CUSTOMER_SITES = {
    qiqi: {
        api: 'https://www.qiqidys.com/api.php/provide/vod',
        name: '七七资源',
    },
    iqiyizyapi: {
        name: '🎬-爱奇艺-',
        api: 'https://apimoontv.threecow.top/?url=https://iqiyizyapi.com/api.php/provide/vod',
        detail: 'https://iqiyizyapi.com'
    },
    dbzy: {
        name: '🎬豆瓣资源',
        api: 'https://apimoontv.threecow.top/?url=https://caiji.dbzy5.com/api.php/provide/vod',
        detail: 'https://dbzy.tv'
    },
    mtzy_me: {
        name: '🎬茅台资源',
        api: 'https://apimoontv.threecow.top/?url=https://caiji.maotaizy.cc/api.php/provide/vod',
        detail: 'https://mtzy.me'
    },
    wolongzyw: {
        name: '🎬卧龙资源',
        api: 'https://apimoontv.threecow.top/?url=https://wolongzyw.com/api.php/provide/vod',
        detail: 'https://wolongzyw.com'
    },
    ikunzy: {
        name: '🎬iKun资源',
        api: 'https://apimoontv.threecow.top/?url=https://ikunzyapi.com/api.php/provide/vod',
        detail: 'https://ikunzy.com'
    },
    dyttzyapi: {
        name: '🎬电影天堂',
        api: 'https://apimoontv.threecow.top/?url=http://caiji.dyttzyapi.com/api.php/provide/vod',
        detail: 'http://caiji.dyttzyapi.com'
    },
    maoyanzy: {
        name: '🎬猫眼资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.maoyanapi.top/api.php/provide/vod',
        detail: 'https://www.maoyanzy.com'
    },
    cj_lzcaiji: {
        name: '🎬量子资源',
        api: 'https://apimoontv.threecow.top/?url=https://cj.lzcaiji.com/api.php/provide/vod',
        detail: 'https://cj.lzcaiji.com'
    },
    zy_360: {
        name: '🎬360 资源',
        api: 'https://apimoontv.threecow.top/?url=https://360zyzz.com/api.php/provide/vod',
        detail: 'https://360zy.com'
    },
    jszyapi: {
        name: '🎬极速资源',
        api: 'https://apimoontv.threecow.top/?url=https://jszyapi.com/api.php/provide/vod',
        detail: 'https://jszyapi.com'
    },
    moduzy: {
        name: '🎬魔都资源',
        api: 'https://apimoontv.threecow.top/?url=https://www.mdzyapi.com/api.php/provide/vod',
        detail: 'https://www.moduzy.net'
    },
    ffzyapi: {
        name: '🎬非凡资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.ffzyapi.com/api.php/provide/vod',
        detail: 'https://cj.ffzyapi.com'
    },
    bfzy: {
        name: '🎬暴风资源',
        api: 'https://apimoontv.threecow.top/?url=https://bfzyapi.com/api.php/provide/vod',
        detail: 'https://bfzy.tv'
    },
    zuida: {
        name: '🎬最大资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.zuidapi.com/api.php/provide/vod',
        detail: 'https://zuida.xyz'
    },
    wujinzy: {
        name: '🎬无尽资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.wujinapi.me/api.php/provide/vod',
        detail: 'https://wujinzy.com'
    },
    xinlangapi: {
        name: '🎬新浪资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.xinlangapi.com/xinlangapi.php/provide/vod',
        detail: 'https://xinlangapi.com'
    },
    wwzy: {
        name: '🎬旺旺资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.wwzy.tv/api.php/provide/vod',
        detail: 'https://api.wwzy.tv'
    },
    subozy: {
        name: '🎬速播资源',
        api: 'https://apimoontv.threecow.top/?url=https://subocaiji.com/api.php/provide/vod',
        detail: 'https://www.subozy.com'
    },
    jinyingzy: {
        name: '🎬金鹰点播',
        api: 'https://apimoontv.threecow.top/?url=https://jinyingzy.com/api.php/provide/vod',
        detail: 'https://jinyingzy.com'
    },
    p2100: {
        name: '🎬飘零资源',
        api: 'https://apimoontv.threecow.top/?url=https://p2100.net/api.php/provide/vod',
        detail: 'https://p2100.net'
    },
    ukuapi: {
        name: '🎬U酷影视',
        api: 'https://apimoontv.threecow.top/?url=https://api.ukuapi88.com/api.php/provide/vod',
        detail: 'https://www.ukuzy.com'
    },
    guangsuapi: {
        name: '🎬光速资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.guangsuapi.com/api.php/provide/vod',
        detail: 'https://api.guangsuapi.com'
    },
    hongniuzy: {
        name: '🎬红牛资源',
        api: 'https://apimoontv.threecow.top/?url=https://www.hongniuzy2.com/api.php/provide/vod',
        detail: 'https://www.hongniuzy.com'
    },
    modu_dongman: {
        name: '🎬魔都动漫',
        api: 'https://apimoontv.threecow.top/?url=https://caiji.moduapi.cc/api.php/provide/vod',
        detail: 'https://caiji.moduapi.cc'
    },
    ryzyw: {
        name: '🎬如意资源',
        api: 'https://apimoontv.threecow.top/?url=https://cj.rycjapi.com/api.php/provide/vod',
        detail: 'https://www.ryzyw.com'
    },
    haohuazy: {
        name: '🎬豪华资源',
        api: 'https://apimoontv.threecow.top/?url=https://hhzyapi.com/api.php/provide/vod',
        detail: 'https://www.haohuazy.com'
    },
    bdzy1: {
        name: '🎬百度云zy',
        api: 'https://apimoontv.threecow.top/?url=https://api.apibdzy.com/api.php/provide/vod',
        detail: 'https://bdzy1.com'
    },
    lovedan: {
        name: '🎬艾旦影视',
        api: 'https://apimoontv.threecow.top/?url=https://lovedan.net/api.php/provide/vod',
        detail: 'https://lovedan.net'
    },
    md_91: {
        name: '🔞麻豆视频',
        api: 'https://apimoontv.threecow.top/?url=https://91md.me/api.php/provide/vod',
        detail: 'https://91md.me'
    },
    jp_91: {
        name: '🔞91-精品-',
        api: 'https://apimoontv.threecow.top/?url=https://91jpzyw.com/api.php/provide/vod',
        detail: 'https://91jpzyw.com'
    },
    aivin: {
        name: '🔞--AIvin-',
        api: 'https://apimoontv.threecow.top/?url=http://lbapiby.com/api.php/provide/vod',
        detail: 'http://lbapiby.com'
    },
    zy_155: {
        name: '🔞155-资源',
        api: 'https://apimoontv.threecow.top/?url=https://155api.com/api.php/provide/vod',
        detail: 'https://155zy2.com'
    },
    yutu: {
        name: '🔞玉兔资源',
        api: 'https://apimoontv.threecow.top/?url=https://apiyutu.com/api.php/provide/vod',
        detail: 'https://apiyutu.com'
    },
    fhapi9: {
        name: '🔞番号资源',
        api: 'https://apimoontv.threecow.top/?url=http://fhapi9.com/api.php/provide/vod',
        detail: 'http://fhapi9.com'
    },
    laosebi: {
        name: '🔞-老色逼-',
        api: 'https://apimoontv.threecow.top/?url=https://apilsbzy1.com/api.php/provide/vod',
        detail: 'https://apilsbzy1.com'
    },
    yyzy: {
        name: '🔞优优资源',
        api: 'https://apimoontv.threecow.top/?url=https://www.yyzywcj.com/api.php/provide/vod',
        detail: 'https://www.yyzywcj.com'
    },
    xiaojizy: {
        name: '🔞小鸡资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.xiaojizy.live/provide/vod',
        detail: 'https://xiaojizy.live'
    },
    hsckzy: {
        name: '🔞黄色仓库',
        api: 'https://apimoontv.threecow.top/?url=https://hsckzy.xyz/api.php/provide/vod',
        detail: 'https://hsckzy.xyz'
    },
    danaizi: {
        name: '🔞-大奶子-',
        api: 'https://apimoontv.threecow.top/?url=https://apidanaizi.com/api.php/provide/vod',
        detail: 'https://apidanaizi.com'
    },
    jkunzy: {
        name: '🔞jkun资源',
        api: 'https://apimoontv.threecow.top/?url=https://jkunzyapi.com/api.php/provide/vod',
        detail: 'https://jkunzyapi.com'
    },
    lbapi9: {
        name: '🔞乐播资源',
        api: 'https://apimoontv.threecow.top/?url=https://lbapi9.com/api.php/provide/vod',
        detail: 'https://lbapi9.com'
    },
    naixxzy: {
        name: '🔞奶香资源',
        api: 'https://apimoontv.threecow.top/?url=https://Naixxzy.com/api.php/provide/vod',
        detail: 'https://Naixxzy.com'
    },
    slapibf: {
        name: '🔞森林资源',
        api: 'https://apimoontv.threecow.top/?url=https://beiyong.slapibf.com/api.php/provide/vod',
        detail: 'https://slapibf.com'
    },
    apilj: {
        name: '🔞辣椒资源',
        api: 'https://apimoontv.threecow.top/?url=https://apilj.com/api.php/provide/vod',
        detail: 'https://apilj.com'
    },
    shayuapi: {
        name: '🔞鲨鱼资源',
        api: 'https://apimoontv.threecow.top/?url=https://shayuapi.com/api.php/provide/vod',
        detail: 'https://shayuapi.com'
    },
    xzytv: {
        name: '🔞-幸资源-',
        api: 'https://apimoontv.threecow.top/?url=https://xzybb2.com/api.php/provide/vod',
        detail: 'https://xzytv.com'
    },
    doudouzy: {
        name: '🔞豆豆资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.douapi.cc/api.php/provide/vod',
        detail: 'https://doudouzy.com'
    },
    didizy: {
        name: '🔞滴滴资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.ddapi.cc/api.php/provide/vod',
        detail: 'https://didizy.com'
    },
    heiliaozy: {
        name: '🔞黑料资源',
        api: 'https://apimoontv.threecow.top/?url=https://www.heiliaozyapi.com/api.php/provide/vod',
        detail: 'https://heiliaozy.cc'
    },
    bwzym3u8: {
        name: '🔞百万资源',
        api: 'https://apimoontv.threecow.top/?url=https://api.bwzyz.com/api.php/provide/vod',
        detail: 'https://api.bwzym3u8.com'
    },
    thzy8: {
        name: '🔞桃花资源',
        api: 'https://apimoontv.threecow.top/?url=https://thzy1.me/api.php/provide/vod',
        detail: 'https://thzy8.me'
    },
    jingpinx: {
        name: '🔞精品资源',
        api: 'https://apimoontv.threecow.top/?url=https://www.jingpinx.com/api.php/provide/vod',
        detail: 'https://www.jingpinx.com'
    },
    souavzyw: {
        name: '🔞souavZY',
        api: 'https://apimoontv.threecow.top/?url=https://api.souavzyw.net/api.php/provide/vod',
        detail: 'https://api.souavzyw.net'
    }  
    };

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}
