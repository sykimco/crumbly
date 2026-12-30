import { useEffect,useState } from "react";
import { getBakeries } from "../../features/bakery/api";
import type { BakerySummary } from "../../features/bakery/types";
import styles from "./BakeryExplorePage.module.css";
import BakeryCard from "../../shared/components/BakeryCard/BakeryCard";
function BakeryExplorePage() {
  const [bakeries, setBakeries] = useState<BakerySummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string|null>(null)

  useEffect(()=>{
    const controller = new AbortController()

    async function loadBakeries() {
      try {
        const data = await getBakeries(controller.signal)
        setBakeries(data)
      } catch {
        if (!controller.signal.aborted){
          setError('빵집 목록을 불러오지 못했습니다.')
        }
      } finally {
        if (!controller.signal.aborted){
          setIsLoading(false)
        }
      }
    }

    loadBakeries()

    return ()=>controller.abort()
  },[])

  if(isLoading) return <p>불러오는 중..</p>
  if(error) return <p>{error}</p>
  
  return (
    <div>
      {bakeries.map((bakery) => (
        <BakeryCard
          key={bakery.bakeryId}
          name={bakery.name}
          description={bakery.address}/>
      ))}
    </div>
 
  )
}

export default BakeryExplorePage;
