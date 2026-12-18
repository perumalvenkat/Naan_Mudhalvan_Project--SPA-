import R1 from '../assets/R1.jpeg'
import R2 from '../assets/R2.jpeg'
import R3 from '../assets/R3.jpeg'
import R4 from '../assets/R4.jpeg'
import R5 from '../assets/R5.jpeg'

export default function Premiumcoll() {
    return (
        <>
            <section className="grid grid-cols-5 gap-10 m-5 p-10" id="up">

                <div className="text-6xl bg-blue-700 p-5 rounded-2xl text-center text-white font-medium col-span-full">
                    Top Collections
                </div>

                <div className="text-3xl font-medium col-span-full">
                    Top Brands
                </div>

                <div className="border-2 border-gray-300 shadow-gray-900 shadow-2xl p-10 rounded-2xl bg-white transition duration-700 ease-in-out hover:-translate-y-5 hover:scale-105 hover:shadow-2xl">
                    <img src={R1} alt="Brand 1" className="rounded-2xl w-full h-auto" />
                </div>

                <div className="border-2 border-gray-300 shadow-gray-900 shadow-2xl p-10 rounded-2xl bg-white transition duration-700 ease-in-out hover:-translate-y-5 hover:scale-105 hover:shadow-2xl">
                    <img src={R2} alt="Brand 2" className="rounded-2xl w-full h-auto" />
                </div>

                <div className="border-2 border-gray-300 shadow-gray-900 shadow-2xl p-10 rounded-2xl bg-white transition duration-700 ease-in-out hover:-translate-y-5 hover:scale-105 hover:shadow-2xl">
                    <img src={R3} alt="Brand 3" className="rounded-2xl w-full h-auto" />
                </div>

                <div className="border-2 border-gray-300 shadow-gray-900 shadow-2xl p-10 rounded-2xl bg-white transition duration-700 ease-in-out hover:-translate-y-5 hover:scale-105 hover:shadow-2xl">
                    <img src={R4} alt="Brand 4" className="rounded-2xl w-full h-auto" />
                </div>

                <div className="border-2 border-gray-300 shadow-gray-900 shadow-2xl p-10 rounded-2xl bg-white transition duration-700 ease-in-out hover:-translate-y-5 hover:scale-105 hover:shadow-2xl">
                    <img src={R5} alt="Brand 5" className="rounded-2xl w-full h-auto" />
                </div>

            </section>

            <aside className="flex flex-row justify-center">
                <button className="bg-gray-950 font-medium p-5 rounded-full">
                    <a href="./Collections.html" className="text-2xl text-white">
                        Explore More
                    </a>
                </button>
            </aside>

            <br />
            <br />
        </>
    )
}
