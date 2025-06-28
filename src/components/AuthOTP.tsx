
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Phone, Shield } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { useToast } from '@/hooks/use-toast';

interface AuthOTPProps {
  onAuthSuccess: () => void;
}

const AuthOTP = ({ onAuthSuccess }: AuthOTPProps) => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSendOTP = async () => {
    if (phoneNumber.length < 9) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer un numéro de téléphone valide",
        variant: "destructive"
      });
      return;
    }
    
    setLoading(true);
    // Simulation d'envoi OTP
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast({
        title: "Code envoyé",
        description: `Code de vérification envoyé au ${phoneNumber}`,
      });
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer le code à 6 chiffres",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    // Simulation de vérification OTP
    setTimeout(() => {
      setLoading(false);
      if (otp === '123456') {
        toast({
          title: "Connexion réussie",
          description: "Bienvenue dans votre espace client Senelec",
        });
        onAuthSuccess();
      } else {
        toast({
          title: "Code incorrect",
          description: "Veuillez vérifier le code reçu par SMS",
          variant: "destructive"
        });
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-600 to-orange-500 rounded-full flex items-center justify-center mb-4 p-1">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <img src="/lovable-uploads/999a2cb0-209d-428f-a431-d33cce240e43.png" alt="Senelec" className="w-12 h-12" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Senelec Customer Care
          </CardTitle>
          <CardDescription>
            {step === 'phone' 
              ? 'Connectez-vous avec votre numéro de téléphone'
              : 'Entrez le code reçu par SMS'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {step === 'phone' ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="77 123 45 67"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button 
                onClick={handleSendOTP}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600"
              >
                {loading ? 'Envoi en cours...' : 'Recevoir le code'}
              </Button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label>Code de vérification</Label>
                <div className="flex justify-center">
                  <InputOTP value={otp} onChange={setOtp} maxLength={6}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <p className="text-sm text-gray-600 text-center">
                  Code envoyé au {phoneNumber}
                </p>
              </div>
              <Button 
                onClick={handleVerifyOTP}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600"
              >
                {loading ? 'Vérification...' : 'Vérifier le code'}
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setStep('phone')}
                className="w-full"
              >
                Changer de numéro
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthOTP;
