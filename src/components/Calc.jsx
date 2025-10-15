import react, { useEffect, useState} from 'react'

const Calc = () => {
const [value, setvalue]=useState('');
return(
    <div>
        <h1><u> <mark>Simple calculator:</mark></u></h1>
        <form action="" style={{backgroundColor:"green"}}>
            <fieldset>
            <div>
                <input type="text"value={value}/>
                  </div>
                  <div>
                    <input type="button"value="AC" onClick={e=>setvalue('')} /> &nbsp;
                    <input type="button" value="DEL" onclick={e=>setvalue(value.slice(0,-1))}/>&nbsp;
                    <input type="button" value="." onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="/" onclick={e=>setvalue(value+e.target.value)} />

                  </div>
                  <div>
                    <input type="button" value="7" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="8" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="+" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="*" onclick={e=>setvalue(value+e.target.value)} />

                     </div>
                     <div>
                        <input type="button" value="0" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="00" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="000" onclick={e=>setvalue(value+e.target.value)} />&nbsp;
                    <input type="button" value="=" onclick={e=>setvalue(value+e.target.value)} />


                     </div>
                     </fieldset>
        </form>
    </div>
)
}