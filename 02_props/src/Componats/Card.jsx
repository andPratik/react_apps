export default function Card({ title = 'tiltle', desicprtion = 'des', tags = ['summer', 'winter', "rain"] }) {

    const tagsString = tags.map((tag, index) => {
        return (
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2" key={index}>{tag}</span>
        )

    })






    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-green-300 m-auto my-2.5">
            <img className="w-full" src="https://v1.tailwindcss.com/img/card-top.jpg" alt="Sunset in the mountains" />
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2">{title}</div>
                <p className="text-gray-700 text-base">
                    {desicprtion}
                </p>
            </div>
            <div className="px-6 pt-4 pb-2">
                {tagsString}
            </div>
        </div>
    );
}

