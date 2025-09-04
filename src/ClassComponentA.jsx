import { Component } from "react";

export class ClassComponentA extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    handleClick = () => {
        //redirect to form validation page
    }

    render() {
        return (
            <div>
                <h2>Class Component A</h2>
                <p>Count: {this.state.count}</p>
                <button onClick={this.handleClick}>
                    Go to Form Validation
                </button>
            </div>
        );
    }
}