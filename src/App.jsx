import { useState } from "react";

function ProductForm() {
  const[ form , setForm] =useState({ //single form object-Instead of creating separate useState for each input,
  //  we store all form values inside one object.
    name:"", price:"",quantity:"", category:""
  });

const[error, setError]=useState({});

//handle user input
const handleInput= (e) => {
  const{name,value}=e.target;

  setForm({...form,[name]:value
  });
};

//handle submit of i/p
const handleSubmit=(e)=>{
  e.preventDefault();

  let newError={};

//validation logic
  if(!form.name.trim()) {
    newError.name="Enter product name!";
  }
  if(!form.price.trim()) {
    newError.price="Enter the Price of product!";
  }
  if(!form.quantity.trim()) {
    newError.quantity="Enter Quantity!";
  }
  if(!form.category.trim()){
    newError.category="Choose the category!";
  }

  //error countered-
  if(Object.keys(newError).length>0) {
    setError(newError);
    return;
  }
   // to submit the form after validation
  console.log("Form Data is Submitted succesfully:",form);

  setError({});

  //to clear the product form
  setForm({
    name:"", price:"", category:"", quantity:""
  });

};

return (
  <form onSubmit={handleSubmit}>
  <h2> Product Form</h2>
    <div>
      <input type="text" name="name" placeholder="Name of Product" value={form.name} onChange={handleInput}/>
        {error.name && <p style={{ color: "red" }}>{error.name}</p>}

    </div>
  <br></br>
    <div>
      <input type="number" name="price" placeholder="Enter the Price" value={form.price} onChange={handleInput} />
        {error.price && <p style={{ color: "red" }}>{error.price}</p>}
       {/* //conditional rendering using && operator */}
    </div>
    <br></br>
    <div>
      <select name="category" value={form.category} onChange={handleInput}>
        <option value=""> Choose the Category</option>
        <option value="Clothing">Clothing </option>
        <option value="Gym Equipments">Gym Equipments</option>
        <option value="Medical">Medical</option>
        <option value="Self care">Self-care</option>
        <option value="Food">Food</option>
        </select>
        {error.category && <p style={{ color: "red" }}>{error.category}</p>}
    </div>
    <br></br>
    <div> 
      <input type="number" name="quantity" placeholder="Enter Quantity" value={form.quantity} onChange={handleInput}/>
       {error.quantity && <p style={{ color: "red" }}>{error.quantity}</p>}
    </div>
    <br></br>
    <button type="submit"> Add Your Product</button>
  </form>
);
}


export default ProductForm;