import React, { Component } from 'react';

class ButtonComponent extends Component {
    render() {
        return (
            <button className="custom-button">
                {this.props.buttonText}
            </button>
        );
    }
}

export default ButtonComponent;