export interface Winner {
  id: number;
  wins: number;
  time: number;
}

export interface CreateWinnerDto {
  id: number;
  wins: number;
  time: number;
}

export interface UpdateWinnerDto {
  wins: number;
  time: number;
}
