import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-sm">
      {/* Branding on the left */}
      <div className="text-xl font-bold tracking-tight">
        Nexora
      </div>

      {/* Menu items on the right */}
      <NavigationMenu>
        <NavigationMenuList className="flex space-x-4">
          <NavigationMenuItem>
            <NavigationMenuLink href="/dashboard">Dashboard</NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Quotations</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/quotations/create">
                Create
              </NavigationMenuLink>
              <NavigationMenuLink href="/quotations/manage">
                Manage
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink href="/contracts">Contracts</NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink href="/inventory">Inventory</NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink href="/reports">Reports</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}
