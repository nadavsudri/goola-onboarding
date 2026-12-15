import { useEffect, useState } from 'react'
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'

interface User {
  id: number
  name: string
  email: string
  company: { name: string }
}

export default function App() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) throw new Error('Request failed')
        return response.json() as Promise<User[]>
      })
      .then(setUsers)
      .catch(() => setError('לא ניתן לטעון את רשימת המשתמשים'))
      .finally(() => setLoading(false))
  }, [])

  const query = search.trim().toLowerCase()
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.company.name}`
      .toLowerCase()
      .includes(query),
  )

  return (
    <main className="page">
      <header className="heading">
        <Typography component="h1" variant="h5">משתמשים</Typography>
        <Typography color="text.secondary">
          {loading ? 'טוען...' : `${filteredUsers.length} משתמשים`}
        </Typography>
      </header>

      <TextField
        label="חיפוש לפי שם, אימייל או חברה"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        fullWidth
        size="small"
      />

      {error ? (
        <Typography role="alert" color="error">{error}</Typography>
      ) : loading ? (
        <Typography role="status">טוען משתמשים...</Typography>
      ) : filteredUsers.length === 0 ? (
        <Typography>לא נמצאו משתמשים</Typography>
      ) : (
        <TableContainer component={Paper} className="table">
          <Table aria-label="רשימת משתמשים">
            <TableHead>
              <TableRow>
                <TableCell align="right">שם</TableCell>
                <TableCell align="right">אימייל</TableCell>
                <TableCell align="right">חברה</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell align="right">{user.name}</TableCell>
                  <TableCell align="right">{user.email}</TableCell>
                  <TableCell align="right">{user.company.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </main>
  )
}