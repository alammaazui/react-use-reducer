import { useReducer, useState } from "react"

export default function Todo ( ){
   
    // todos  = >  []
    // todos  = >  [{id :1 ,title :"title value" ,status : false } ]
    // todos  = >  [{id :1 ,title :"title value" ,status : false } ,{id :2 ,title :"title value" ,status : false } ]
    // todos  = >  [{id :1 ,title :"title value" ,status : false } ,{id :2 ,title :"title value" ,status : true } ]
    // todos  = >  [ {id :2 ,title :"title value" ,status : true } ]
    /* [
        { id: 1783156698244, title: "read book", status: false },
                {
        "id": 1783156702781,
        "title": "read bookeat food",
        "status": false
        }
    ]*/
    // const [todos ,setTodos] = useState([])
     function reducer (todos , action ){
  
        switch (action.type){
            case "ADDTASK": return ([...todos , action.payload]) 
            case "REMOVETASK": return (todos.filter(todo => (todo.id != action.payload)))
            case "CHANGESTATUS": return ( todos.map (todo => {

                if(todo.id == action.payload){
                    return {...todo ,status : true}
                }
                return todo

            }))
        }
    }

    const [todos , dispatch] = useReducer(reducer, [])
    console.log("current state of reducer variable todos : "  , todos);

    const [taskname,setTaskName] = useState("") 

    const add_task = (e)=>{
        e.preventDefault()
        
        const todo =  {id : Date.now(),title :taskname ,status:false}

        dispatch({type : "ADDTASK" ,payload:todo})
    }


    return(
        <>  
            <form onSubmit={(e)=>{ add_task(e)}} >
                <input type="text" placeholder="enter your task content" onInput={(e)=>{setTaskName(e.target.value)}}/>
                <input type="submit" value="Create Task" />
            </form>
            <h1>Task List</h1>
            <ul>   
                {todos.map(todo=> (
                    <li>
                        {todo.title}
                        <button onClick={()=>{dispatch({type : "CHANGESTATUS" ,payload:todo.id}) }}>Mark Completed</button>
                
                        <button onClick={()=>{dispatch({type : "REMOVETASK" ,payload:todo.id}) }}>Remove Task</button>
                    </li>

                ) )} 
            </ul>
        </>
    )

}