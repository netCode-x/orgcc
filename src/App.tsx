
function  Child(kk: {name: String}){

    console.log("props 是否被冻结: "+ Object.isFrozen(kk))

    kk.name= "修改后的名字";

    console.log("props 修改后： "+ kk.name)

    return <h2>当前的名字是： {kk.name}</h2>
}

function App(){
    return <Child name="Tom" />
}
export default App;