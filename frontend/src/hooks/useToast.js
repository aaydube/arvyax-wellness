import { useState } from 'react';


export default function useToast() {
const [message, setMessage] = useState('');


const show = (msg, timeout = 3000) => {
setMessage(msg);
setTimeout(() => setMessage(''), timeout);
};


return { message, show };
}