const express=require("express")
const router=express.Router()

const Student=require("../models/Student.js")

//get request 
    router.get("/get-students", async(req,res)=>{
    try{
    //will fetch students from database
    const students=await Student.find()
    //In JavaScript, an empty array [] is still "truthy." therefore if(!students) is still true
    if (students.length===0){
        console.log("No students found")
        return res.json({message:"No students found"})

    } 
    console.log("students",students)
    return res.status(200).json(students)
    }   
    catch(error)  {
        return res.json({message:error.message})
    }
})

//post 
    router.post("/create-student", async(req,res)=>{
        try{
            /* const {name,email,password,mobile,address,gradeLevel,fatherName,fatherMobile,totalMarks}=req.body
                newStudent= new Student(
                {name,email,password,mobile,address,gradeLevel,fatherName,fatherMobile,totalMarks}
            ) */
            
            // Use 'Student.create' to save req.body properties in one line instead of destrucing 
            const student= await Student.create(req.body)
            console.log("student created sucessfully")
            return res.status(201).json({message:"student created successfully",
                                         data:student
            })
        }
        catch(error){
            return res.status(400).json({message:error.message})
        }
    })

//Delete

//while creating document mongo db assigns the obj_id,the database sends document details and obj_id to node server, 
//your node server sends the whole json to frontend along with obj_id,now the Frontend now "holds" that ID in its memory.
//So, when the user clicks "Delete": The Frontend already has the ID,It doesn't ask again to database for ID_obj

    router.delete("/delete-student/:id", async (req,res)=>{
        try{
            const deletedStudent= await Student.findByIdAndDelete(req.params.id);
    
            if (!deletedStudent){
                res.status(404).json({message:"student not found"})
            }
            
            res.status(200).json({
                message:"student deleted successfully ",
                data:deletedStudent
            })
        }
        catch (error){
            res.status(500).json({message:error.message})
        }
    })

//put 
    router.put("/update-student/:id", async (req,res)=>{
        //When a user fills out a form on the frontend and clicks "Submit," that data is packed into the "Body" of the request.
        //Express receives this and puts it inside req.body.
        /*
        req.params.id: Comes from the URL (e.g., /update-student/123). Tells MongoDB which specific document to look for.
        req.body : Tells MongoDB what new data to put into that document.Mongoose looks at this object and updates only the fields provided.
        { new: true,  } : By default Mongodb sends unupdated document, to prevent that you must set this to true for updated data,
         runValidators: true: Your Schema says email must be a String, if user updates other data it was invalid, so this option ensures with schema again with mongoose
        */
        
         try{
            updatedStudent= await Student.findByIdAndUpdate(
                req.params.id,
                req.body,
                {new:true, runValidators:true}  //'new: true' returns the updated version                 
            )
            if(!updatedStudent){
                return res.status(404).json({message:"student not found"})
            }
            return res.status(200).json({
                message:"Student updated successfully",
                data:updatedStudent
            })
        }
        catch(error){
            return res.status(400).json({message:error.message})
        }
    })

module.exports=router