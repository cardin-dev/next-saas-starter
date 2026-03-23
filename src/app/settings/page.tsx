"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-lg font-semibold tracking-tight">Settings</h1>
        <p className="text-xs text-muted-foreground">Manage your application configuration</p>
      </div>

      <Card>
        <CardHeader className="px-4 pt-4 pb-2">
          <CardTitle className="text-sm font-medium">General</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">App Name</label>
            <Input className="h-8 text-xs" placeholder="Your app name" defaultValue="App Name" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Description</label>
            <Input className="h-8 text-xs" placeholder="A brief description" />
          </div>
          <Separator />
          <div className="flex justify-end">
            <Button size="sm" className="h-7 text-xs">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="px-4 pt-4 pb-2">
          <CardTitle className="text-sm font-medium">API Keys</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">API Key</label>
            <Input className="h-8 text-xs font-mono" type="password" placeholder="sk-..." />
          </div>
          <Separator />
          <div className="flex justify-end">
            <Button size="sm" className="h-7 text-xs">Save Key</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
