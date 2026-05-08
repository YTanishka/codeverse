const {getLanguageById,submitBatch,submitToken} = require("../utils/ProblemUtility");
const Problem = require("../models/problem");
const User = require("../models/user");
const Submission = require("../models/submission");

// const createProblem = async (req,res)=>{

//     const {title,description,difficulty,tags,
//         visibleTestCases,hiddenTestCases,startCode,
//         referenceSolution, problemCreator
//     } = req.body;


//     try{
       
//       for(const {language,completeCode} of referenceSolution){
         

//         // source_code:
//         // language_id:
//         // stdin: 
//         // expectedOutput:

//         const languageId = getLanguageById(language);
          
//         // I am creating Batch submission
//         const submissions = visibleTestCases.map((testcase)=>({
//             source_code:completeCode,
//             language_id: languageId,
//             stdin: testcase.input,
//             expected_output: testcase.output
//         }));


//         const submitResult = await submitBatch(submissions);
//         // console.log(submitResult);

//         const resultToken = submitResult.map((value)=> value.token);

//         // ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
        
//        const testResult = await submitToken(resultToken);

//       //  console.log(testResult);

//        for(const test of testResult){
//         if(test.status_id!=3){
//          return res.status(400).send("Error Occured");
//         }
//        }

//       }


//       // We can store it in our DB

//     const userProblem =  await Problem.create({
//         ...req.body,
//         // ...req is a spread operator
//         problemCreator: req.result._id
//       });

//       res.status(201).send("Problem Saved Successfully");
//     }
//     catch(err){
//         res.status(400).send("Error: "+err);
//     }
// }



// chat gpt

const createProblem = async (req, res) => {
  try {
    const {
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
    } = req.body;

    // ✅ Defensive checks
    if (!title || !description || !difficulty || !referenceSolution || !visibleTestCases) {
      return res.status(400).send("Missing required fields.");
    }

    if (!Array.isArray(referenceSolution)) {
      return res.status(400).send("referenceSolution must be an array.");
    }

    if (!Array.isArray(visibleTestCases)) {
      return res.status(400).send("visibleTestCases must be an array.");
    }

    // ✅ Run each reference solution against visible test cases
    for (const { language, completeCode } of referenceSolution) {
      const languageId = getLanguageById(language);
      if (!languageId) {
        return res.status(400).send(`Unsupported language: ${language}`);
      }

      const submissions = visibleTestCases.map((testcase) => ({
        source_code: completeCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output,
      }));

      // Submit batch
      const submitResult = await submitBatch(submissions);

      const resultTokens = submitResult.map((value) => value.token);

      const testResults = await submitToken(resultTokens);

      for (const test of testResults) {
        if (test.status?.id !== 3) {
          return res.status(400).send("One or more test cases failed.");
        }
      }
    }

    // ✅ Save problem in DB
    const savedProblem = await Problem.create({
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
      problemCreator: req.result._id, // assuming this comes from auth middleware
    });

    res.status(201).json({
      message: "Problem saved successfully.",
      problemId: savedProblem._id,
    });
  } catch (err) {
    console.error("Create problem error:", err);
    res.status(500).send("Server Error: " + err.message);
  }
};



// end


const updateProblem = async(req,res) => {

  const {id} = req.params

  const {title,description,difficulty,tags,
     visibleTestCases,hiddenTestCases,startCode,
     referenceSolution, problemCreator
 } = req.body;

  try {

    if(!id) 
    {
     return res.status(400).send("Missing Id Field")
    }


   const DsaProblem =  Problem.findById(id);
   if(!DsaProblem) 
   {
    return res.status(404).send("ID is not Present in the server")
   }

          for(const {language,completeCode} of referenceSolution){

        const languageId = getLanguageById(language);

        const submissions = visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));

        const submitResult = await submitBatch(submissions);
        
        const resultToken = submitResult.map((value)=> value.token);

       const testResult = await submitToken(resultToken);

       for(const test of testResult){
        if(test.status_id!=3){
         return res.status(400).send("Error Occured");
        }
       }

      }

    const newProblem = await Problem.findByIdAndUpdate(id, {...req.body}, {runValidators:true, new:true})

    res.status(200).send(newProblem)


  } catch (error) {
    res.status(500).send("Error : "+error)
  }

}

const deleteProblem = async (req, res)=> {
 const {id} = req.params

 try {
  
  if(!id) 
    return res.status(400).send("Id is Missing")

  const deletedProblem = await Problem.findByIdAndDelete(id);

  if(!deletedProblem) {
    return res.status(404).send("Problem is missing")
  }

  res.status(200).send("Successfully Deleted")


 } catch (error) {
  res.status(500).send("Error" + error)
 }
}


const getProblemById = async (req, res)=> {
 const {id} = req.params

 try {
  
  if(!id) 
    return res.status(400).send("Id is Missing")

  const getProblem = await Problem.findById(id).select('_id title description difficulty tags visibleTestCases startCode referenceSolution ')

  // hidden test cases wala nahi aaye usko hum minus (-) mark kar denge

  if(!getProblem) {
    return res.status(404).send("Problem is missing")
  }

  res.status(200).send(getProblem)


 } catch (error) {
  res.status(500).send("Error" + error)
 }
}

const getAllProblem = async (req, res)=> {
 
 try {
  
  const getProblem = await Problem.find({}).select('_id title  difficulty tags')

  if(getProblem.length == 0) {
    return res.status(404).send("Problem is missing")
  }

  res.status(200).send(getProblem)


 } catch (error) {
  res.status(500).send("Error" + error)
 }
}

const solvedAllProblembyUser = async (req, res) => {
  try {
    const userId = req.result._id;

    const user = await User.findById(userId).populate({
      path: "problemSolved",
      select: "_id title difficulty tags"
    });

    res.status(200).json({
      problems: user.problemSolved,
      count: user.problemSolved.length,
      message: "Solved problems fetched successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};

const submittedProblem = async(req,res)=> {
  try {
    const userId = req.result._id;
  const problemId = req.params.pid;

 const ans = await Submission.find({userId, problemId})

 if(ans.length==0) 
  res.status(200).send("No submission is Present")
 res.status(200).send(ans);
  } catch (error) {
    res.status(500).send("Internal Server Error")
  }
}

module.exports = {createProblem, updateProblem, deleteProblem, getProblemById, getAllProblem,solvedAllProblembyUser,submittedProblem};