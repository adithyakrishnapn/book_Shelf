import express from 'express';
const router = express.Router();
import { book } from '../models/bookModel.js';
import upload from '../middlewares/multerconfig.js';


router.post('/',upload.single('coverImage'),async(req,res)=>{
    try{
        if(!req.body.title || !req.body.author || !req.body.publishYear){
            return res.status(400).send({message:"Missing required fields: title, author, publishYear"});
        } else{
            console.log("Request Body:", req.body);


                const newBook = new book({
                    coverImage: req.file.filename,
                    title: req.body.title,
                    author: req.body.author,
                    publishYear: req.body.publishYear
                })

                const create = await book.create(newBook);
                return res.status(201).json({message:"Book created successfully", book: create});
            }
    }catch(error){
        console.error("Error creating book:", error);
        return res.status(500).send({message:"Internal Server Error"});
    }
});

router.get("/", async (req, res) => {
  try {
    // Convert query params to numbers (with defaults)
    const page = parseInt(req.query.page) || 1;      // default page = 1
    const limit = parseInt(req.query.limit) || 10;   // default limit = 10
    const skip = (page - 1) * limit;

    // Fetch paginated results
    const books = await book.find({})
      .skip(skip)
      .limit(limit);

    const total = await book.countDocuments();

    return res.status(200).json({
      total,               // total number of books in database
      page,                // current page
      limit,               // page size
      totalPages: Math.ceil(total / limit),
      books              
    });

  } catch (error) {
    console.error("Error fetching books:", error);
    return res.status(500).send({ message: "Internal Server Error" });
  }
});


router.get('/:id', async(req,res)=>{
    try{
        const bookId = req.params.id;
        const foundBook = await book.findById(bookId);
        if(!foundBook){
            return res.status(404).send({message:"Book not found"});
        }
        return res.status(200).json(foundBook);
    }catch(error){
        console.error("Error fetching book by ID:", error);
        return res.status(500).send({message:"Internal Server Error"});
    }
})

router.put('/:id',upload.single('coverImage'), async(req,res)=>{
    try{
        if(!req.body.title || !req.body.author || !req.body.publishYear){
            return res.status(400).send({message:"Missing required fields: title, author, publishYear"});
        }
        const bookId =req.params.id;
        const updateBook = await book.findByIdAndUpdate(bookId, {
            coverImage: req.file.filename,
            title: req.body.title,
            author: req.body.author,
            publishYear: req.body.publishYear
        });
        if(!updateBook){
            return res.status(404).send({message:"Book not found"});
        }
        return res.status(200).json({
            message: "Book updated successfully",
            book: updateBook
        });
    }catch(error){
        console.error("Error updating book:", error);
        return res.status(500).send({message:"Internal Server Error"});
    }
});

router.delete('/:id', async(req,res)=>{
    try{
        const bookId = req.params.id;
        const deleteBook = await book.findByIdAndDelete(bookId);
        if(!deleteBook){
            return res.status(404).send({message:"Book not found"});
        }
        return res.status(200).json({
            message: "Book deleted successfully",
            book: deleteBook
        })
    }catch(error){
        console.error("Error deleting book:", error);
        return res.status(500).send({message:"Internal Server Error"});
    }
});


export default router;