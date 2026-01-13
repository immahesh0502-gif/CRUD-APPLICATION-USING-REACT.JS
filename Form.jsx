
function Form(props) {
    console.log(props);

    let {id,name, price, category } = props.data;
    console.log(id)

    return (
        <div>
            <form className="form-overlay">
                <div className="form-group">
                    <label>Id :</label>
                    <input
                        className="form-control mt-2"
                        value={id}
                        type="number"
                        onChange={props.handlechange}
                        name="id"
                        placeholder="Enter Id"
                    />
                </div>

                <div className="form-group">
                    <label>Name :</label>
                    <input
                        className="form-control mt-2"
                        value={name}
                        type="text"
                        onChange={props.handlechange}
                        name="name"
                        placeholder="Product name"
                    />
                </div>

                <div className="form-group">
                    <label>Price :</label>
                    <input
                        className="form-control mt-2"
                        value={price}
                        type="number"
                        onChange={props.handlechange}
                        name="price"
                        placeholder="Product Price"
                    />
                </div>

                <div className="form-group">
                    <label>Category :</label>
                    <select
                        className="form-control mt-2"
                        value={category}
                        onChange={props.handlechange}
                        name="category"
                    >
                        <option value="-1">Select Category</option>
                        <option value="mobiles">Mobiles</option>
                        <option value="laptops">Laptops</option>
                        <option value="tv">TV</option>
                    </select>
                </div>

                <button
                    className="btn btn-primary float-end"
                    onClick={(e) => {
                        e.preventDefault();
                        props.add(props.data);
                    }}
                >
                    Send
                </button>

                <button
                    className="btn btn-danger float-end"
                    onClick={(e) => {
                        e.preventDefault();
                        props.closeForm();
                    }}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default Form;
