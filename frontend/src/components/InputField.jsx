// src/components/InputField.js
import { useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const InputField = ({ label, type, placeholder, icon: Icon, ...props }) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <Form.Group className="mb-3">
            <Form.Label>{label}</Form.Label>
            <InputGroup>
                <Form.Control type={inputType} placeholder={placeholder} {...props} />

                {/* Only render InputGroup.Text if password OR icon provided */}
                {(isPassword || Icon) && (
                    <InputGroup.Text
                        style={{ cursor: isPassword ? "pointer" : "default" }}
                        onClick={() => isPassword && setShowPassword(!showPassword)}
                    >
                        {isPassword ? (
                            showPassword ? (
                                <AiOutlineEyeInvisible size={18} />
                            ) : (
                                <AiOutlineEye size={18} />
                            )
                        ) : (
                            Icon && <Icon size={18} />
                        )}
                    </InputGroup.Text>
                )}
            </InputGroup>
        </Form.Group>
    );
};

export default InputField;
