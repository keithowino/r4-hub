"use client";

import { useState } from "react";
import {
    Camera,
    Mail,
    Trash2,
    Key,
    Shield,
    ArrowLeft,
    CalendarIcon,
    EyeIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetaDataInsert, useIdentity } from "@/platform";
import { displayName, getInitials, memberSince } from "@/lib/utils";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useResources } from "@/hooks/useResources";
import { Text } from "@/components/ui/typography/Text";
import Heading from "@/components/ui/typography/Heading";

const profile = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    jobTitle: "Senior Product Designer",
};

export default function AccountPage() {
    const { user } = useIdentity();
    const { resources = [], stats } = useResources();

    // Personal form
    const [form, setForm] = useState({
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        jobTitle: profile.jobTitle,
        company: "Acme Inc.",
    });

    // Account tab toggles
    const [accountVisibility, setAccountVisibility] = useState(true);

    // Security tab toggles
    const [loginNotifications, setLoginNotifications] = useState(true);

    // Notifications tab toggles
    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        marketing: true,
        weekly: true,
        security: true, // disabled/always-on
    });

    const navigate = useNavigate();
    const location = useLocation();

    const goBack = () => {
        if (location.state?.from) {
            navigate(location.state.from);
        } else {
            navigate(-1); // Fallback to browser history
        }
    };

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        // Wire this up to your API / server action
        console.log("Saved profile:", form);
    };

    return (
        <>
            <MetaDataInsert
                title={`${displayName(user) + "'s"} Profile`}
                description="Start organizing your developer resources today."
                noIndex={true}
            />
            <div className="bg-background">
                <div className="max-w-5xl mx-auto px-4 py-6 md:py-10 space-y-6">
                    {/* Back Button */}
                    <button
                        onClick={goBack}
                        className="flex items-center gap-2 text-primary hover:text-muted-foreground mb-6 group"
                    >
                        <ArrowLeft
                            size={18}
                            className="group-hover:-translate-x-0.5 transition"
                        />
                        <span className="text-sm">Back</span>
                    </button>
                    {/* Profile header card */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card>
                            <CardContent>
                                <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
                                    <div className="relative">
                                        <Avatar className="h-24 w-24">
                                            {/* TODO */}
                                            <AvatarImage
                                                src=""
                                                alt={displayName(user)}
                                            />
                                            <AvatarFallback className="text-2xl font-bold">
                                                {getInitials(user)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="absolute -right-2 -bottom-2 h-8 w-8 rounded-full"
                                            aria-label="Change profile photo"
                                        >
                                            <Camera />
                                        </Button>
                                    </div>

                                    <div className="flex-1 space-y-2">
                                        <div className="flex flex-col gap-2 md:flex-row md:items-center">
                                            <Heading level={4} className="my-0!">
                                                {displayName(user)}
                                            </Heading>
                                            <Badge variant="secondary">
                                                Pro Member
                                            </Badge>
                                        </div>

                                        <Text size="text-xs">
                                            {profile.jobTitle}
                                        </Text>

                                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <Mail className="size-4" />
                                                {user.email}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <CalendarIcon className="size-4" />
                                                Joined {memberSince(user)}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <EyeIcon size={12} />
                                                {stats.totalVisits} total visits
                                            </div>
                                        </div>
                                    </div>

                                    <Button>Edit Profile</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Tabs */}
                    <Tabs defaultValue="personal" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="personal">Personal</TabsTrigger>
                            <TabsTrigger value="account">Account</TabsTrigger>
                            <TabsTrigger value="security">Security</TabsTrigger>
                            <TabsTrigger value="notifications">
                                Notifications
                            </TabsTrigger>
                        </TabsList>

                        {/* ---------------- Personal ---------------- */}
                        <TabsContent value="personal" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Personal Information</CardTitle>
                                    <CardDescription>
                                        Update your personal details and profile
                                        information.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <Field
                                                id="firstName"
                                                label="First Name"
                                                value={form.firstName}
                                                onChange={handleChange}
                                            />
                                            <Field
                                                id="lastName"
                                                label="Last Name"
                                                value={form.lastName}
                                                onChange={handleChange}
                                            />
                                            <Field
                                                id="email"
                                                label="Email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                            />
                                            <Field
                                                id="phone"
                                                label="Phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                            />
                                            <Field
                                                id="jobTitle"
                                                label="Job Title"
                                                value={form.jobTitle}
                                                onChange={handleChange}
                                            />
                                            <Field
                                                id="company"
                                                label="Company"
                                                value={form.company}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        {/* <div className="space-y-2">
                                            <Label htmlFor="bio">Bio</Label>
                                            <Textarea
                                                id="bio"
                                                rows={4}
                                                value={form.bio}
                                                onChange={handleChange}
                                                placeholder="Tell us about yourself..."
                                            />
                                        </div> */}

                                        {/* <div className="space-y-2">
                                            <Label htmlFor="location">
                                                Location
                                            </Label>
                                            <Input
                                                id="location"
                                                value={form.location}
                                                onChange={handleChange}
                                            />
                                        </div> */}

                                        <div className="flex justify-end gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                            >
                                                Cancel
                                            </Button>
                                            <Button type="submit">
                                                Save Changes
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* ---------------- Account ---------------- */}
                        <TabsContent value="account" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Account Settings</CardTitle>
                                    <CardDescription>
                                        Manage your account preferences and
                                        subscription.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <Label className="text-base">
                                                Account Status
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Your account is currently active
                                            </p>
                                        </div>
                                        <Badge
                                            variant="ghost"
                                            className="text-green-700 dark:text-green-300 border border-green-700 dark:border-green-300"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-start" />
                                            Active
                                        </Badge>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <Label className="text-base">
                                                Subscription Plan
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Pro Plan - $29/month
                                            </p>
                                        </div>
                                        <Button variant="outline">
                                            Manage Subscription
                                        </Button>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <Label className="text-base">
                                                Account Visibility
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Make your profile visible to
                                                other users
                                            </p>
                                        </div>
                                        <Switch
                                            checked={accountVisibility}
                                            onCheckedChange={
                                                setAccountVisibility
                                            }
                                            aria-label="Toggle account visibility"
                                        />
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <Label className="text-base">
                                                Data Export
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Download a copy of your data
                                            </p>
                                        </div>
                                        <Button variant="outline">
                                            Export Data
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="text-destructive">
                                        Danger Zone
                                    </CardTitle>
                                    <CardDescription>
                                        Irreversible and destructive actions
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <Label className="text-base">
                                                Delete Account
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Permanently delete your account
                                                and all data
                                            </p>
                                        </div>
                                        <Button variant="destructive">
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete Account
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* ---------------- Security ---------------- */}
                        <TabsContent value="security" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Security Settings</CardTitle>
                                    <CardDescription>
                                        Manage your account security and
                                        authentication.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <Label className="text-base">
                                                    Password
                                                </Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Last changed 3 months ago
                                                </p>
                                            </div>
                                            <Button variant="outline">
                                                <Key className="mr-2 h-4 w-4" />
                                                Change Password
                                            </Button>
                                        </div>

                                        <Separator />

                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <Label className="text-base">
                                                    Two-Factor Authentication
                                                </Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Add an extra layer of
                                                    security to your account
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant="ghost"
                                                    className="text-green-700 dark:text-green-300 border border-green-700 dark:border-green-300"
                                                >
                                                    Enabled
                                                </Badge>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    Configure
                                                </Button>
                                            </div>
                                        </div>

                                        <Separator />

                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <Label className="text-base">
                                                    Login Notifications
                                                </Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Get notified when someone
                                                    logs into your account
                                                </p>
                                            </div>
                                            <Switch
                                                checked={loginNotifications}
                                                onCheckedChange={
                                                    setLoginNotifications
                                                }
                                                aria-label="Toggle login notifications"
                                            />
                                        </div>

                                        <Separator />

                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <Label className="text-base">
                                                    Active Sessions
                                                </Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Manage devices that are
                                                    logged into your account
                                                </p>
                                            </div>
                                            <Button variant="outline">
                                                <Shield className="mr-2 h-4 w-4" />
                                                View Sessions
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* ---------------- Notifications ---------------- */}
                        <TabsContent
                            value="notifications"
                            className="space-y-6"
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>
                                        Notification Preferences
                                    </CardTitle>
                                    <CardDescription>
                                        Choose what notifications you want to
                                        receive.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <ToggleRow
                                            label="Email Notifications"
                                            description="Receive notifications via email"
                                            checked={notifications.email}
                                            onCheckedChange={(v) =>
                                                setNotifications((n) => ({
                                                    ...n,
                                                    email: v,
                                                }))
                                            }
                                        />
                                        <Separator />
                                        <ToggleRow
                                            label="Push Notifications"
                                            description="Receive push notifications in your browser"
                                            checked={notifications.push}
                                            onCheckedChange={(v) =>
                                                setNotifications((n) => ({
                                                    ...n,
                                                    push: v,
                                                }))
                                            }
                                        />
                                        <Separator />
                                        <ToggleRow
                                            label="Marketing Emails"
                                            description="Receive emails about new features and updates"
                                            checked={notifications.marketing}
                                            onCheckedChange={(v) =>
                                                setNotifications((n) => ({
                                                    ...n,
                                                    marketing: v,
                                                }))
                                            }
                                        />
                                        <Separator />
                                        <ToggleRow
                                            label="Weekly Summary"
                                            description="Get a weekly summary of your activity"
                                            checked={notifications.weekly}
                                            onCheckedChange={(v) =>
                                                setNotifications((n) => ({
                                                    ...n,
                                                    weekly: v,
                                                }))
                                            }
                                        />
                                        <Separator />
                                        <ToggleRow
                                            label="Security Alerts"
                                            description="Important security notifications (always enabled)"
                                            checked={notifications.security}
                                            onCheckedChange={() => {}}
                                            disabled
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </>
    );
}

function Field({ id, label, type = "text", value, onChange }) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <Input id={id} type={type} value={value} onChange={onChange} />
        </div>
    );
}

function ToggleRow({ label, description, checked, onCheckedChange, disabled }) {
    return (
        <div className="flex items-center justify-between">
            <div className="space-y-1">
                <Label className="text-base">{label}</Label>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            <Switch
                checked={checked}
                onCheckedChange={onCheckedChange}
                disabled={disabled}
                aria-label={label}
            />
        </div>
    );
}
