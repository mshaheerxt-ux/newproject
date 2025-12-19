'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { User } from '@/types/user'

interface UserFormProps {
  onAddUser: (user: Omit<User, 'id' | 'createdAt'>) => void
}

export function UserForm({ onAddUser }: UserFormProps): JSX.Element {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [role, setRole] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    
    if (!name.trim() || !email.trim() || !role) {
      return
    }

    setIsSubmitting(true)

    onAddUser({
      name: name.trim(),
      email: email.trim(),
      role,
    })

    // Reset form
    setName('')
    setEmail('')
    setRole('')
    setIsSubmitting(false)
  }

  return (
    <Card className="shadow-xl border-2 border-blue-100">
      <CardHeader>
        <CardTitle className="text-2xl text-gray-900">Add New User</CardTitle>
        <CardDescription className="text-base">
          Fill out the form below to add a user to the directory
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-medium text-gray-700">
              Full Name
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
              required
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-base font-medium text-gray-700">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role" className="text-base font-medium text-gray-700">
              Role
            </Label>
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Developer">Developer</SelectItem>
                <SelectItem value="Designer">Designer</SelectItem>
                <SelectItem value="Product Manager">Product Manager</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Sales">Sales</SelectItem>
                <SelectItem value="Support">Support</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white"
            disabled={isSubmitting || !name.trim() || !email.trim() || !role}
          >
            {isSubmitting ? 'Adding...' : 'Add User'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
