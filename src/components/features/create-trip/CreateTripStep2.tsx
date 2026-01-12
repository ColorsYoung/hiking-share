"use client";

import { Calculator, Truck, ShoppingBag, Utensils } from "lucide-react";
import { TripFormData } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface Step2Props {
  data: TripFormData;
  updateData: (updates: Partial<TripFormData>) => void;
}

export function CreateTripStep2({ data, updateData }: Step2Props) {
  const { t } = useLanguage();
  const { expenses, maxMembers } = data;

  const handleExpenseChange = (field: keyof TripFormData['expenses'], value: number) => {
    updateData({
      expenses: {
        ...expenses,
        [field]: value,
      },
    });
  };

  const totalCost = Object.values(expenses).reduce((a, b) => a + b, 0);
  const costPerPerson = maxMembers > 0 ? Math.ceil(totalCost / maxMembers) : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground">{t.createTrip.step2.title}</h3>
        <p className="text-sm text-muted-foreground">{t.createTrip.step2.subtitle}</p>
      </div>

      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <Truck className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-700">{t.createTrip.step2.vanCost}</label>
            </div>
            <input
              type="number"
              value={expenses.van}
              onChange={(e) => handleExpenseChange("van", parseInt(e.target.value) || 0)}
              className="w-32 p-2 rounded border border-slate-300 text-right font-mono"
              placeholder={t.createTrip.step2.vanCostPlaceholder}
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-700">{t.createTrip.step2.porterCost}</label>
            </div>
            <input
              type="number"
              value={expenses.porter}
              onChange={(e) => handleExpenseChange("porter", parseInt(e.target.value) || 0)}
              className="w-32 p-2 rounded border border-slate-300 text-right font-mono"
              placeholder={t.createTrip.step2.porterCostPlaceholder}
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-700">{t.createTrip.step2.foodCost}</label>
            </div>
            <input
              type="number"
              value={expenses.food}
              onChange={(e) => handleExpenseChange("food", parseInt(e.target.value) || 0)}
              className="w-32 p-2 rounded border border-slate-300 text-right font-mono"
              placeholder={t.createTrip.step2.foodCostPlaceholder}
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{t.createTrip.step2.totalBudget}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{t.createTrip.step2.baht}{totalCost.toLocaleString()}</p>
          </div>
          <div className="bg-primary p-4 rounded-lg shadow-sm text-center text-primary-foreground">
            <p className="text-xs uppercase tracking-wider font-semibold opacity-90">{t.createTrip.step2.costPerPerson}</p>
            <p className="text-3xl font-bold mt-1">{t.createTrip.step2.baht}{costPerPerson.toLocaleString()}</p>
            <p className="text-xs opacity-75 mt-1">{maxMembers} {t.tripCard.perPerson.replace('/ ', '')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
