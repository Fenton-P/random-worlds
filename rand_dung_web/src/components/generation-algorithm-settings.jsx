import { CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function GenerationAlgorithmSettings({ algorithm, generationType, values, onChange, disabled = false }) {
    const description = generationType.description ?? algorithm.description;

    return (
        <div className="flex flex-col gap-5">
            <h3 className="text-sm font-medium">{generationType.name ?? algorithm.name}</h3>
            {description && <CardDescription>{description}</CardDescription>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {algorithm.fields.map(({ name, label, min, max, defaultValue }) => (
                    <div key={name} className="flex flex-col gap-2">
                        <Label htmlFor={`generation-setting-${name}`}>{label}</Label>
                        <Input
                            id={`generation-setting-${name}`}
                            name={name}
                            type="number"
                            inputMode="numeric"
                            min={min}
                            max={max}
                            step="1"
                            value={values[name] ?? String(defaultValue)}
                            disabled={disabled}
                            onChange={(event) => onChange({
                                ...values,
                                [name]: event.target.value,
                            })}
                        />
                    </div>
                ))}
            </div>
            <CardDescription>Use whole numbers within the ranges shown.</CardDescription>
        </div>
    );
}
