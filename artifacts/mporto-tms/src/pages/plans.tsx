import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { mockPlans } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';

const featureComparison = [
  { name: 'Number of Users', basic: '5', standard: '20', premium: 'Unlimited', enterprise: 'Unlimited' },
  { name: 'Core Modules', basic: true, standard: true, premium: true, enterprise: true },
  { name: 'Advanced Scheduling', basic: false, standard: true, premium: true, enterprise: true },
  { name: 'API Access', basic: false, standard: false, premium: true, enterprise: true },
  { name: 'Custom Reporting', basic: false, standard: true, premium: true, enterprise: true },
  { name: 'SSO & SAML', basic: false, standard: false, premium: false, enterprise: true },
  { name: 'Support SLA', basic: '99%', standard: '99.9%', premium: '99.99%', enterprise: '99.99% Guaranteed' },
];

export default function Plans() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Subscription Plans</h1>
        <p className="text-xl text-muted-foreground">Manage tier options and feature limits for tenants.</p>
        
        <div className="flex items-center justify-center gap-3 pt-4">
          <span className={`text-sm font-medium ${!yearly ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
          <Switch checked={yearly} onCheckedChange={setYearly} />
          <span className={`text-sm font-medium ${yearly ? 'text-foreground' : 'text-muted-foreground'}`}>Yearly (Save 20%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {mockPlans.map((plan) => (
          <Card 
            key={plan.id} 
            className={`relative flex flex-col hover-elevate transition-all duration-300 ${
              plan.isPopular ? 'border-primary shadow-md scale-[1.02]' : 'border-border/50'
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-primary text-primary-foreground font-semibold px-3 py-1 shadow-sm">
                  Most Popular
                </Badge>
              </div>
            )}
            <CardHeader className={`${plan.isPopular ? 'bg-primary/5 rounded-t-xl pb-8' : 'pb-8'}`}>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>Perfect for growing teams</CardDescription>
              <div className="mt-4 flex items-baseline text-4xl font-extrabold">
                {plan.priceMonthly !== null ? (
                  <>
                    ${yearly ? Math.round(plan.priceMonthly * 0.8) : plan.priceMonthly}
                    <span className="ml-1 text-xl font-medium text-muted-foreground">/mo</span>
                  </>
                ) : (
                  <span className="text-2xl">Custom Pricing</span>
                )}
              </div>
              {yearly && plan.priceMonthly !== null && (
                <p className="text-sm text-emerald-500 font-medium mt-1">Billed annually</p>
              )}
            </CardHeader>
            <CardContent className="flex-1 pt-6">
              <ul className="space-y-4 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                variant={plan.isPopular ? 'default' : (plan.priceMonthly === null ? 'outline' : 'secondary')}
              >
                {plan.priceMonthly === null ? 'Contact Sales' : 'Select Plan'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="max-w-5xl mx-auto pt-12 pb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">Compare Plan Features</h2>
          <p className="text-muted-foreground mt-2">Find the right capabilities for your organization's needs.</p>
        </div>

        <div className="rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-foreground border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-semibold text-base w-1/3">Feature</th>
                <th className="px-6 py-4 font-semibold">Basic</th>
                <th className="px-6 py-4 font-semibold text-primary">Standard</th>
                <th className="px-6 py-4 font-semibold">Premium</th>
                <th className="px-6 py-4 font-semibold">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {featureComparison.map((feature, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{feature.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof feature.basic === 'boolean' ? (feature.basic ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-300 dark:text-slate-700" />) : feature.basic}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof feature.standard === 'boolean' ? (feature.standard ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-300 dark:text-slate-700" />) : feature.standard}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof feature.premium === 'boolean' ? (feature.premium ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-300 dark:text-slate-700" />) : feature.premium}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof feature.enterprise === 'boolean' ? (feature.enterprise ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-slate-300 dark:text-slate-700" />) : feature.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}