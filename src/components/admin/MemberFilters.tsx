
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

interface MemberFiltersProps {
  selectedPlan: string;
  selectedService: string;
  selectedMember: string;
  selectedTraining: string;
  onPlanChange: (value: string) => void;
  onServiceChange: (value: string) => void;
  onMemberChange: (value: string) => void;
  onTrainingChange: (value: string) => void;
  onBatchAction: () => void;
}

export const MemberFilters = ({
  selectedPlan,
  selectedService,
  selectedMember,
  selectedTraining,
  onPlanChange,
  onServiceChange,
  onMemberChange,
  onTrainingChange,
  onBatchAction
}: MemberFiltersProps) => {
  return (
    <div className="space-y-4 mb-6">
      {/* First row - Main filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center">
        <div className="grid grid-cols-2 sm:flex gap-3 sm:gap-4 flex-1">
          <Select value={selectedPlan} onValueChange={onPlanChange}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="All Plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plan</SelectItem>
              <SelectItem value="basic">Basic Plan</SelectItem>
              <SelectItem value="premium">Premium Plan</SelectItem>
              <SelectItem value="family">Family Plan</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedService} onValueChange={onServiceChange}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="All Service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Members</SelectItem>
              <SelectItem value="active">Active Members</SelectItem>
              <SelectItem value="inactive">Inactive Members</SelectItem>
              <SelectItem value="expired">Expired Members</SelectItem>
            </SelectContent>
          </Select>

          <div className="col-span-2 sm:col-span-1">
            <Button 
              variant="outline" 
              className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-medium"
              onClick={onBatchAction}
            >
              <span className="sm:hidden">Batch Select</span>
              <span className="hidden sm:inline">Batch</span>
              <span className="hidden sm:inline ml-1">Select Batch</span>
            </Button>
          </div>
        </div>

        <Select value={selectedMember} onValueChange={onMemberChange}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Order By Created" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="created">Order By Created</SelectItem>
            <SelectItem value="name">Order By Name</SelectItem>
            <SelectItem value="expiry">Order By Expiry</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Second row - Additional filters */}
      <div className="grid grid-cols-2 sm:flex gap-3 sm:gap-4">
        <Select value={selectedTraining} onValueChange={onTrainingChange}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="General Training" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">General Training</SelectItem>
            <SelectItem value="personal">Personal Training</SelectItem>
            <SelectItem value="group">Group Training</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="All Members" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Members</SelectItem>
            <SelectItem value="new">New Members</SelectItem>
            <SelectItem value="returning">Returning Members</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
