import { useContext } from 'react'
import { Prod_Context } from './Prod_Context'
import "./Prod.css"
const Prod_Show = () => {
    const {state,dispatch}=useContext(Prod_Context)

    const LastItemIndex= state.currentPage*state.itemsPerPage;
    const FirstItemIndex= LastItemIndex - state.itemsPerPage;
    const currentItems= state.data.slice(FirstItemIndex,LastItemIndex);

    const totalPage= Math.ceil(state.data.length/state.itemsPerPage)

  return (
    <div>
        <input 
         placeholder='keep searching' 
         value={state.search}
          onChange={(e)=>dispatch({type:"find",payload:e.target.value})}>
          </input>

        <span></span>
        <button id='sort'onClick={()=>dispatch({type:"sort"})}>Sort</button>
      <div id='one'>
     {
       currentItems.map((a)=>{

           return(
            <div id='two'>
         <img src={a.images} alt={a.title} height='100px'></img>
          <p>{a.title}</p>
          <h5>{a.price}</h5>

            </div>
            )
        })
     }
      </div>

      <div id='Page'>
        <button
         disabled={state.currentPage==1}
         onClick={()=>dispatch({type:"setPage",payload:state.currentPage-1})}
         >
          prev</button>

          <button
         disabled={state.currentPage==totalPage}
         onClick={()=>dispatch({type:"setPage",payload:state.currentPage+1})}
         >
          next</button>
      </div>
    </div>
  )
}

export default Prod_Show
