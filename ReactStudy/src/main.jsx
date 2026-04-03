import { createRoot } from 'react-dom/client'

function add(x, y) {
  return x + y;
}

const expression = (
  <h1>React is {add(5, 5)} times better with JSX</h1>
)


const myElement = (
  <table>
    <tr>
      <th>Name</th>
    </tr>
    <tr>
      <td>John</td>
    </tr>
    <tr>
      <td>Elisa</td>
    </tr>
  </table>
)

const comments = (
  <h1>Hello {/*Wonderful*/} World</h1>
)


createRoot(document.getElementById('root')).render(
  // <h1>Hello in root</h1>
  comments
)
//根据id,再通过render函数把页面渲染到浏览器上.
createRoot(document.getElementById('radical')).render(
  // <h1>Hello in radical</h1>
  // expression
) 



createRoot(document.getElementById('proot')).render(
  // <h2>Hello in proot</h2>
)
