export const FormValidationUsingHTML = () => {

    const submitForm = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
    alert(`Name: ${name}, Email: ${email}`);
    }

    return (
        <div>
            <h2>Form to Validate</h2>
            <form onSubmit={(e) => submitForm(e)}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="name">Email</label>
                    <input type="email" id="email" name="email" required  minLength={8}/>

                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};