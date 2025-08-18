import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
    return (
        <div className="bg-white m-8 py-4 px-8 rounded-full flex justify-between items-center">
            <div><Link href="/"><Image src="/next.svg" alt="" width={100} height={100} /></Link></div>
            <nav className="text-black font-bold text-xl">
                <ul className="flex items-center gap-4">
                    <li><Link href="/missions">Missions</Link></li>
                </ul>
            </nav>
        </div>
    );
}