import React, { useState } from 'react'
import Navbar from './Navbar'

const Addphoto = () => {

const [input,changeInput]=new useState(
    {id:"",title:"",url:""}
)

const InputHandler=(event)=>{
    changeInput({...input,[event.target.name]:event.target.value})
}

const readLines=()=>{
    console.log(input)
}

  return (
    <div>
          <Navbar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12">
                        <label htmlFor="" className="form-label">ID</label>
                        <input type="text" className="form-control" name='id' value={input.id} onChange={InputHandler} />
                    </div>
                    <div className="col col-12 col-sm-12">
                        <label htmlFor="" className="form-label">Title</label>
                        <input type="text" className="form-control" name='title' value={input.title} onChange={InputHandler} />
                    </div>
                    <div className="col col-12 col-sm-12">
                        <label htmlFor="" className="form-label">url</label>
                        <input type="text" className="form-control" name='url' value={input.url} onChange={InputHandler}/>
                    </div>
                    <div className="col col-12 col-sm-12">
                        <button className="btn btn-success" onClick={readLines}>Submit</button>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Addphoto