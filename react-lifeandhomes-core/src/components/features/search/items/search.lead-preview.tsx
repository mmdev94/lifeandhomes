import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Subheading } from '@/components/ui/heading'
import type { LeadPreviewProps } from '../search.types'
import { BADGE_COLORS, LEAD_STATUS_COLORS } from '../search.consts'

export const LeadPreview: React.FC<LeadPreviewProps> = ({ lead }) => {
  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex items-center mb-4">
        <Subheading className="mr-2">{lead.name}</Subheading>
        <Badge color={BADGE_COLORS.LEAD}>Lead</Badge>
      </div>

      {lead.email && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Email</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {lead.email}
          </p>
        </div>
      )}

      {lead.phone && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Phone</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {lead.phone}
          </p>
        </div>
      )}

      {lead.status && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Status</h4>
          <Badge color={
            lead.status === 'qualified' ? LEAD_STATUS_COLORS.HOT :
              lead.status === 'viewing' || lead.status === 'negotiating' ? LEAD_STATUS_COLORS.WARM :
                lead.status === 'new' || lead.status === 'lost' ? LEAD_STATUS_COLORS.COLD :
                  LEAD_STATUS_COLORS.DEFAULT
          }>
            {lead.status}
          </Badge>
        </div>
      )}

      {lead.source && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Source</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {lead.source}
          </p>
        </div>
      )}

      {lead.lastContact && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Last Contact</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {new Date(lead.lastContact).toLocaleDateString()}
          </p>
        </div>
      )}

      {lead.notes && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Notes</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {lead.notes}
          </p>
        </div>
      )}
    </div>
  )
}
