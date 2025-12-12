import './styles.css'
import { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'

export default function BoardLink({data}) {
    return (
        <tr>
            <td><Link to={'/board/'+ data.bid}>{data.boardname}</Link></td>
        </tr>
    )
}