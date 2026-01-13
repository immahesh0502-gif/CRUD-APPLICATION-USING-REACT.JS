import { useEffect, useState } from "react"
import { deleteData, getData, postData, putData } from "./Api"
import Table from "./Table"
import Form from "./Form"



function App() {
    let [products, setproducts] = useState([]);
    let [openform, setopenform] = useState(false);
    let [initialform, setform] = useState({id:"", name: "", price: "", category: "" });
    let [edit, setedit] = useState(false);

    useEffect(() => {
        getProducts();
    }, []);

    let changeFormdata = (event) => {
        let { name, value } = event.target;
        setform({ ...initialform, [name]: value });
    };

    let getProducts = async () => {
        let res = await getData();
        setproducts(res.data);
    };

    let deleteProduct = async (id) => {
        await deleteData(id);
        getProducts();
    };

    let showForm = () => {
        setopenform(true);
        // setform({id:"",name: "", price: "", category: "" });
        setedit(false); 
    };

    let close = () => {
        setopenform(false);
    };

    let addProduct = async (product) => {
        let data = {
            id:product.id,
            name: product.name,
            price: product.price,
            category: product.category
        };

        if (edit) {
            await putData(product.id, data); 
        } 
        else {
            await postData(data);
            getProducts();
        }
        
        setopenform(false);
        setedit(false);
        
    };

    let editproduct = (product) => {
        setopenform(true);
        setedit(true);
        setform({
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category
        });
    };

    return (
        <div className="wrapper m-5 w-50">
            <h1 className="text-primary">Crud Application...</h1>
            <button className="btn btn-primary" onClick={() => { showForm(); }}>Add Product</button>
            <Table products={products} delete={deleteProduct} edit={editproduct} />
            {openform && <Form closeForm={close} data={initialform} add={addProduct} handlechange={changeFormdata} />}
        </div>
    );
}

export default App;
