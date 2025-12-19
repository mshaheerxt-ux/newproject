'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { User } from '@/types/user'
import { Trash2, Mail, Calendar } from 'lucide-react'

interface UserListProps {
  users: User[]
  onDeleteUser: (id: string) => void
}

export function UserList({ users, onDeleteUser }: UserListProps): JSX.Element {
  if (users.length === 0) {
    return (
      <Card className="shadow-lg border-2 border-gray-100">
        <CardContent className="py-12">
          <div className="text-center text-gray-500">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-700">No users yet</h3>
            <p className="text-gray-600">Add your first user to get started!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Directory ({users.length})
      </h2>
      
      {users.map((user: User) => (
        <Card
          key={user.id}
          className="shadow-lg border-2 border-gray-100 hover:border-blue-200 transition-all duration-200 hover:shadow-xl"
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 truncate">
                      {user.name}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="mt-1 bg-blue-100 text-blue-700 hover:bg-blue-200"
                    >
                      {user.role}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Added {formatDate(user.createdAt)}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDeleteUser(user.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50 flex-shrink-0"
                aria-label="Delete user"
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
