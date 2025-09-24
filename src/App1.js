import React, { Component } from 'react';
import './App1.css';
class Tiger extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
        };

        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        this.setState({ count: this.state.count+ 1 });
    }

    render() {
        return (
            <div className="tiger">
                <h1>Counter App </h1>
                <p>Count: {this.state.count}</p>
                <button onClick={this.handleClick}>Increment</button>
            </div>
        );
    }
}

export default Tiger;