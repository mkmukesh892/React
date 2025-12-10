export default function TabButton({children, isActive, ...rest}) {
    console.log('TAB_BUTTON');
    return (
        <li>
            <button className={isActive ? 'active' : ''} {...rest}>{children}</button>
        </li>
    )
};