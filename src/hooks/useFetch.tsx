import {useState, useEffect} from 'react'
import type { Blog, Response as Returned } from '../types/blogTypes'
 
const useFetch: Returned = (url) => {
  const [data, setData] = useState<Blog | null>(null)
  const [isPending, setIsPending] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)


  useEffect(() => {

    const abortCont = new AbortController()

    fetch(url, {signal: abortCont.signal})
      .then(res => {
        if (!res.ok) {
          throw new Error("Could not fetch for this resource")
        }
        return res.json()
      })
      .then(data => {
        setData(data)
        setIsPending(false)
        setError(null)
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setIsPending(false)
        }
    })

    return () => abortCont.abort()
  }, [url])

  return { data, isPending, error }
}

export default useFetch;
