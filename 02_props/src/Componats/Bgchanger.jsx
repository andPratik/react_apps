import { useState } from "react"

export default function Bgchanger(props) {

    const [color, setColor] = useState("black");

    return (
        <div className="w-full h-screen flex justify-center  " style={{ "background-color": color }}>

            <div className="text-amber-50 bottom-1.5 fixed mx-auto bg-amber-300 p-2 rounded-full flex justify-center space-x-1 ">
                <button className="rounded-2xl px-1.5 text-center bg-red-900" onClick={() => setColor("red")}>red</button>
                <button className="rounded-2xl px-1.5 text-center bg-blue-900" onClick={() => setColor("blue")}>Blue</button>
                <button className="rounded-2xl px-1.5 text-center bg-green-900" onClick={() => setColor("green")}>green</button>
            </div>

        </div>

    );
}
