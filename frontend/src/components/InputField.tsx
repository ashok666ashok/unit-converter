

const InputField = ({readOnly}:{readOnly?:boolean}) => {
  return (
    <div>
        <input type="number"  className="p-5 h-10 outline dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 bg-gray-300 rounded-l-lg" placeholder="Enter Amount" readOnly={readOnly}/>
    </div>
  )
}

export default InputField