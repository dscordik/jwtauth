import React, {type ChangeEvent, useState} from 'react';
import {Input}from "../../../Shared/ui";
import Button from "../../../Shared/ui/Button/Button.tsx";
import {validateEmail} from "../utils/ValidateEmail.ts";
import {validatePassword} from "../utils/ValidatePassword.ts";


const Form = () => {
    const [formInputs,setFormInputs] = useState({
        email: '',
        password:'',
        repeatPassword:''
    })
    const [message,setMessage] = useState('')

    const HandleForm = (e) => {
        e.preventDefault()
        setMessage('')
        if (!validateEmail(formInputs.email)) {
            setMessage('Некорректный email');
            return;
        }
        if (!validatePassword(formInputs.password)) {
            setMessage('Пароль должен быть минимум 12 символов и содержать буквы и цифры');
            return;
        }
        if (formInputs.password !== formInputs.repeatPassword) {
            return false;
        }

        setMessage('Форма отправлена');
        console.log(formInputs)
    }
    return (
        <form onSubmit={HandleForm}>
            <Input value={formInputs.email} onInput={(e:ChangeEvent<HTMLInputElement>) => {
                    setFormInputs({...formInputs, email: e.target.value}
                )}}
            />
            <Input value={formInputs.password} onInput={(e:ChangeEvent<HTMLInputElement>) => {
                    setFormInputs({...formInputs,password: e.target.value}
                )}}
            />
            <Input value={formInputs.repeatPassword} onInput={(e:ChangeEvent<HTMLInputElement>)=> {
                    setFormInputs({...formInputs, repeatPassword: e.target.value})
                }}
            />
            <Button >Отправить</Button>
            {message }
        </form>
    );
};

export default Form;