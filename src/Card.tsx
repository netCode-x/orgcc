
import React from "react";

// 子组件
function Child({ render }: { render: (name: string) => React.ReactNode }) {
    const name = "张三";

    return (
        <div>
            <h3>子组件</h3>
            {render(name)}
        </div>
    );
}

// 父组件
export default function Card() {
    return (
        <div>
            <h2>父组件</h2>
            <Child
                render={(name) => (
                    <p>父组件接收到子组件的数据：{name}</p>
                )}
            />
        </div>
    );
}
