import {useState} from "react";

export function useForm(initialForm) {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value});
    }

    function handleReset() {
        setForm(initialForm);
        setError("");
        setFieldErrors({});
    }

    return {form, setForm, error, setError, fieldErrors, setFieldErrors, handleChange, handleReset};
}
