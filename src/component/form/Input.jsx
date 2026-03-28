import { useState } from 'react'

const options = ['text', 'password', 'email', 'number', 'file', 'checkbox', 'radio', 'date', 'range', 'submit', 'button']

function Input() {
    const [properties, setProperties] = useState({})
    const [className, setClassName] = useState()

    return (<>
        <div className='flex flex-col min-w-100 gap-4'>
            <h2>Create input</h2>
            <select
                className='outline rounded px-2 py-1 focus:outline-white'
                onChange={(e) => setProperties(prev => ({ ...prev, type: e.target.value }))} >
                {options.map(el => (
                    <option key={el} value={el}>{el}</option>
                ))}
            </select>
            <textarea value={className} placeholder='bg-red-500 font-bold' cols={5} className='p-2 outline rounded' onChange={(e) => setClassName(e.target.value)} />

            {(properties.length || className) &&
                <div className='flex gap-3 text-white px-2 border-l-3 rounded w-fit p-3 bg-indigo-600 font-bold'>
                    <span>𓃑</span><p>Input</p>
                </div>
            }
            <input {...properties} className={className} />
        </div>
    </>
    )
}

export default Input