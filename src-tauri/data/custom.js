window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});window.addEventListener('load', () => {

    const mask = document.createElement('div');

    Object.assign(mask.style, {
        position: 'fixed',
        left: '0px',
        top: '0px',
        width: '250px',
        height: '50px',
        background: '#fff',
        zIndex: '99999998'
    });

    document.body.appendChild(mask);

    const logo = document.createElement('div');

    logo.innerHTML = '水木清北报考系统';

    Object.assign(logo.style, {
        position: 'fixed',
        left: '8px',
        top: '8px',
        fontFamily: 'SimSun,宋体',
        fontSize: '26px',
        fontWeight: 'bold',   
        color: '#4B0082',
        lineHeight: '40px',
        zIndex: '99999999',
        background: '#fff'
    });

    document.body.appendChild(logo);

    document.title = '水木清北报考系统';

});