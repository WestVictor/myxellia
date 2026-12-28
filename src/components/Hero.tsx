import MultiBarChart from "./MultiBarChart";

export default function Hero(){
    return (
        <div className="px-10 py-5 space-y-5 bg-[#FBFCFC]">
            <h2 className="text-lg font-bold">Welcome, Ahmed</h2>
            <div className="flex">
                <div className="w-2/3 border-[1.5] border-[#E4E4E4] rounded-2xl py-7">
                    <div className="flex justify-between px-7">
                        <div className="space-y-2">
                            <h2 className="text-lg font-bold">Sales Overview</h2>
                            <p className="text-xs">Showing overview Jan 2022 - Sep 2022</p>
                        </div>
                        <div className="rounded-full border border-[#E4E4E4] px-7 py-2 flex items-center justify-center">View Transactions</div>
                    </div>
                    <div className="flex justify-end items-center gap-7 text-md py-5 px-7">
                        <p>1 Week</p>
                        <p>1 Month</p>
                        <p className="bg-[#F5F5F5] rounded-lg px-5 py-2 font-bold">1 Year</p>
                    </div>
                    <hr className="w-full border border-[#E4E4E4]"/>
                    <div className="flex w-1/2">
                        <MultiBarChart />
                        <div className="*:border-[1.5] *:border-[#E4E4E4] *:rounded-2xl">
                            <div></div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}