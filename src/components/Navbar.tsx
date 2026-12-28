import { themeBlack } from "@/constants";
import { Icons } from "@/icons";
import Image from "next/image";

export default function Navbar(){
    return (
        <div className="*:flex *:items-center">
            <div style={{ background: themeBlack }} className="justify-between h-15 py-5 px-10">
                <Image src="/logo.png" width={100} height={100} alt="Logo" />

                <div className="flex items-center gap-2">
                    <span>{Icons.notification}</span>
                    <span>{Icons.calculator}</span>
                    <span>{Icons.budget}</span>
                    <span>{Icons.message}</span>
                    <span>{Icons.profile}</span>
                </div>
            </div>
            <div className="justify-between px-10 py-3.5 *:flex *:items-center *:gap-1">
                <p className="bg-[#F5F5F5] rounded-md px-7 py-1 font-bold"><span>{Icons.home}</span><span>Dashboard</span></p>
                <p><span>{Icons.toolbox}</span><span>Listings</span></p>
                <p><span>{Icons.user}</span><span>Users</span></p>
                <p><span>{Icons.request}</span><span>Request</span></p>
                <p><span>{Icons.application}</span><span>Applications</span></p>

                <div className="bg-[#F5F5F5] border-[1.5] border-[#E4E4E4] rounded-xl px-3 py-2 flex items-center gap-2 w-72">
                    <span>{Icons.search}</span>
                    <input type="text" className="bg-transparent border-0 outline-0 w-full placeholder:text-[#919191]" placeholder="Search listings, users here..."  />
                </div>
            </div>
        </div>
    )
}