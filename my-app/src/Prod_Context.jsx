
import { useReducer, useState } from 'react'
import { useEffect ,createContext} from 'react'

export const Prod_Context =createContext()

let initialData={
    data:[],
    search:"",
    currentPage:1,
    itemsPerPage:10
};
function reducer(state,action){
    if(action.type=="Fetch_data"){
        console.log(action);
        
        return{
            ...state,
            data:action.payload
        }
    }

    else if(action.type=="sort"){
        return{
            ...state,
            data:[...state.data].sort((a,b)=>a.price-b.price)
        }
    }

    else if(action.type=="find"){
         
        // if(action.payload==""){
        //  return{
        //     ...state,
        //     search:"",
        //     data:state.data
        //  }
        // }
            return{
            ...state,
            search:action.payload,
            data:[...state.data.filter(item=>
                item.title.toLowerCase().includes(action.payload.toLowerCase())
            )],
           currentPage:1
        }
        }
        
         
    

    else if(action.type=="setPage"){
        return{
            ...state,
            currentPage:action.payload  
        }
    }

    else{
            return state
        }

}
const Context = ({children}) => {
    const[state,dispatch]=useReducer(reducer,initialData)

    const[loading,setLoading]=useState(true)
 useEffect(()=>{
   const timer=setTimeout(()=>{
    setLoading(false)
   },2000)


   fetch('https://dummyjson.com/products').
   then((res)=>{
    return res.json()
   }).then((data)=>{
   dispatch({type:"Fetch_data",payload:data.products})

   })

   
 },[])


 if(loading){
    return(
        <div id='main'>
        <h1>Welcome to My Shop</h1>
        </div>
    )
 }

  return (
    <div>
      <Prod_Context.Provider value={{state,dispatch}} >
     {children}
      </Prod_Context.Provider>
    </div>
  )
}

export default Context
