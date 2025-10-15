import * as meduItems from './data.js'
function MenuItem({imageUrl, name, isOpen}) {
    const className = isOpen? "menu-item-open" : "menu-item";
    return (
        <div className={className}>
            <img src={imageUrl} alt={''}/>
            <span>{name}</span>
        </div>
    );
}
export function MenuItems({isOpen}) {
    return (
        <div className="menu-box" style={{width: isOpen ? "280px" : "72px"}}>
            <div>
                { meduItems.leftMenuItemsTop.map(item => <MenuItem imageUrl={item.imageUrl} name={item.name} isOpen={isOpen}/>)}
            </div>
            <div>
                { meduItems.leftMenuItemsMiddle.map(item => <MenuItem imageUrl={item.imageUrl} name={item.name} isOpen={isOpen}/>)}
            </div>
            <div>
                { meduItems.leftMenuItemsBottom.map(item => <MenuItem imageUrl={item.imageUrl} name={item.name} isOpen={isOpen}/>)}
            </div>
        </div>
    );
}