import { useEffect } from 'react'
import { useCurrentUserRetrieve } from '@/gen'

/**
 * Hook to fetch and provide the current user's permissions.
 * @returns Object containing user permissions and loading state
 */
export const useUserPermissions = () => {
  const {
    data: user,
    isLoading,
    error
  } = useCurrentUserRetrieve({
    query: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
    }
  })

  const permissions = user?.permissions || null

  useEffect(() => {
    if (permissions) {
      localStorage.setItem('userPermissions', JSON.stringify(permissions))
    }
  }, [permissions])

  return {
    permissions,
    user,
    isLoading,
    error: error ? (error instanceof Error ? error : new Error('Failed to fetch user data')) : null,
    canCreateListings: permissions?.can_create_listings || false,
    canViewListings: permissions?.can_view_listings || false,
    canEditOwnListings: permissions?.can_edit_own_listings || false,
    canDeleteOwnListings: permissions?.can_delete_own_listings || false,

    canCreateProperties: permissions?.can_create_properties || false,
    canEditProperties: permissions?.can_edit_properties || false,
    canDeleteProperties: permissions?.can_delete_properties || false,

    canCreateOffices: permissions?.can_create_offices || false,
    canEditOwnOffices: permissions?.can_edit_own_offices || false,
    canDeleteOwnOffices: permissions?.can_delete_own_offices || false,

    canViewBrokers: permissions?.can_view_brokers || false,
    canViewOffices: permissions?.can_view_offices || false,
  }
}
