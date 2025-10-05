import prisma from '@/lib/prisma'
import Link from 'next/link';
export default async function GifteesPage(){
    try{
        const giftees = await prisma.giftee.findMany();
        if(giftees.length === 0){
            return (
                <div>
                    <h1>No Giftees Found</h1>
                    <Link href="/giftees/new"><button>贈り相手を追加</button></Link>
                </div>
            )
        }
        return (
            <div>
                <h1>Giftees</h1>
                <p>Manage your giftees here!</p>
                <div>
                    {giftees.map(giftee=>(
                        <div key={giftee.id}>
                            <h2>{giftee.name}</h2>
                            <h2>{giftee.relationship}</h2>
                            <h2>{giftee.birthdate?.toDateString()}</h2>
                        </div>
                    ))}
                </div>
                <Link href="/giftees/new"><button>贈り相手を追加</button></Link>
                </div>
  )
    } catch (error) {
        console.error("Error fetching giftees:", error);
        return(
            <div>
                <h1>贈り相手の取得中にエラーが発生しました</h1>
            </div>
        )
    }
}