import "./App.css"
export function Heading({setIsOpen, isOpen}) {
    return (
        <div className="heading">
            <div className="heading-left">
                <div className="heading-menu" onClick={() => setIsOpen(!isOpen)}><img src={"/image/23eed5ad87ea421fa5561d53e0d059b7.png"} alt={""} /></div>
                <a href={"#"}><img className="heading-logo" src={"/image/20201124032511.png"} alt={""} /></a>
            </div>
            <div className="heading-container">
                <input placeholder="模拟退火算法" />
                <button><i></i>搜索</button>
                <button>AI 搜索</button>
            </div>
            <div className="heading-right">
                <button>登录</button>
                <a href={"#"}>会员-新人礼包<img src={"/image/105eda9d414f4250a7c3fe45be3cd15f.png"} alt={""} />
                    <div className="gift-container">
                        <div className="gift-top"></div>
                        <p>会员特权</p>
                        <div className="gift-center">
                            <a><img src={"/image/d13a280b90104ee9996cdaad27e525bb.png"} alt={""} /><p>资源下载</p></a>
                            <a><img src={"/image/60ac0ea3ca294d22898d0f7d7d66fb31.png"} alt={""} /><p>文章免费</p></a>
                            <a><img src={"/image/d13a280b90104ee9996cdaad27e525bb.png"} alt={""} /><p>AI权益</p></a>
                            <a><img src={"/image/60ac0ea3ca294d22898d0f7d7d66fb31.png"} alt={""} /><p>限时买赠</p></a>
                        </div>
                        <a>立即开通<span>会员年卡买1送1</span></a>
                    </div>
                </a>
                <a href={"#"}>消息<i></i></a>
                <a href={"#"}><img src={"/image/icon-add-16.png"} alt={""} />创作</a>
            </div>
        </div>
    );
}