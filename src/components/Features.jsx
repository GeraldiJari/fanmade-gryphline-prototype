import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: <Shield className="w-10 h-10 text-indigo-600" />,
    title: "Secure by Design",
    desc: "Built with enterprise-grade security to keep your data safe."
  },
  {
    icon: <Zap className="w-10 h-10 text-indigo-600" />,
    title: "Fast & Reliable",
    desc: "Optimized for performance with minimal downtime."
  },
  {
    icon: <Globe className="w-10 h-10 text-indigo-600" />,
    title: "Global Access",
    desc: "Seamlessly accessible worldwide across all platforms."
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <Card
              key={index}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <CardContent className="flex flex-col items-center text-center space-y-4">
                {item.icon}
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
