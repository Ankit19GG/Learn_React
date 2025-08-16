const reactEl={
    type:"a",
    props:{
        href:"https://www.google.com",
        target:"_blank",
    },
    children:'Click me to visit google'
}

function customrender(reactEl,container){
    // const domEl=document.createElement(reactEl.type)
    // domEl.innerHTML=reactEl.children
    // domEl.setAttribute("href",reactEl.props.href)
    // domEl.setAttribute('target',reactEl.props.target)
    // container.appendChild(domEl)
    const DomEl=document.createElement(reactEl.type)
    DomEl.innerHTML=reactEl.children
    for(const prop in reactEl.props){
        if(prop==="children") continue;
        DomEl.setAttribute(prop,reactEl.props[prop])
    }
    container.appendChild(DomEl)
}

const maincontainer=document.querySelector("#root")

customrender(reactEl,maincontainer)