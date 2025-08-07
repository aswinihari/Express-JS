import express from "express";
let app=express();

let todos =[
    {
        id:1,
        task:"eating",
        completed:false,
    },
    {
        id:2,
        task:"playig",
        completed:false,
    },
    {
        id:3,
        task:"gaming",
        completed:true,
    },
];
//middleware stack
app.use(express.json());
// fetching
app.get("/todos",(req,res,next)=>{
    if(!todos.length){
        res.statusCode(200).json({message:"No peding todos"});
        return;
    }

    if(req.query.completed){
    let filteredTodos=todos.filter(todo=>{
        return todo.completed===Boolean(req.query.completed)
    })
    res.status(200).json(filteredTodos);
    return;
    }
    res.status(200).json(todos);
    });
// postin todods
    app.post("/todos",(req,res,next)=>{
        if(!req.body || !req.body.task){
            res.statusCode(200).json({message:"task is required"});
            return;
        }

        let newTodo ={
            id:todos.length+1,
            task:req.body.task,// importtant
            completed:false,
        };
        todos.push(newTodo);
        res.status(201).json(newTodo);
        });

// dynamic url - namaku enna vanuma ath mattum fetch panna use pannuvan

    app.get("/todos/:id",(req,res,next)=>{
    let todo = todos.find ((obj)=>{
        return obj.id===Number(req.params.id)// params  means parameter
    });
    if(!todo){
        res.status(200).json({message:"no todo with that id to fetch!"});
        return;
    }
    res.status(200).json(todo)
});
// put method
app.put("/todos/:id",(req,res,next)=>{
let todoIndex=todos.findIndex((todo)=>{
return todo.id === Number (req.params.id)
});
if(todoIndex<0){
res.status(200).json ({message:" no todo with that id not found!"});
return;
}
todos[todoIndex].task=req.body.task
res.status(200).json(todos[todoIndex])
})

// status method

app.put("/todos/status/:id",(req,res,next)=>{
let todoIndex=todos.findIndex((todo)=>{
return todo.id === Number (req.params.id)
});
if(todoIndex<0){
res.status(200).json ({message:" no todo with that id not found!"});
return;
}
todos[todoIndex].completed=req.body.completed
res.status(200).json(todos[todoIndex])
})

// delete method

app.delete("/todos/:id",(req,res,next)=>{
let todoIndex=todos.findIndex((todo)=>{
return todo.id === Number(req.params.id)
});
if(todoIndex<0){
res.status(200).json ({message:" no todo with that id not found!"});
return;
}
todos.splice(todoIndex,1)
res.status(200).json({message:"deleted successfully"})
})

export default app;

    

