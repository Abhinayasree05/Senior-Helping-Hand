import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { HelpingHandSchema } from "../types/validationSchema";

import type {
  HelpingHandFormData } from "../types/formTypes";

// Define AnswerStatus values used by the form select
const AnswerStatus = {
  TRUE: "true",
  FALSE: "false",
  PARTIAL: "partial",
} as const;

export default function HelpingHandForm() {

  const {

    register,
    handleSubmit,

    formState: { errors }

  } = useForm<HelpingHandFormData>({

    resolver: zodResolver(HelpingHandSchema)

  });

  const onSubmit = (data: HelpingHandFormData) => {

    console.log(data);

    alert("Form Submitted Successfully");

  };

  return (

    <Paper

      sx={{
        width: 650,
        margin: "40px auto",
        padding: 4
      }}

    >

      <Typography
        variant="h4"
        gutterBottom
      >

        Senior Helping Hand

      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>

        <TextField

          label="Senior Name"

          fullWidth

          margin="normal"

          {...register("seniorName")}

          error={!!errors.seniorName}

          helperText={errors.seniorName?.message}

        />

        <TextField

          label="Senior Number"

          fullWidth

          margin="normal"

          {...register("seniorNumber")}

          error={!!errors.seniorNumber}

          helperText={errors.seniorNumber?.message}

        />

        <TextField

          label="Question Asked"

          fullWidth

          multiline

          rows={3}

          margin="normal"

          {...register("question")}

          error={!!errors.question}

          helperText={errors.question?.message}

        />

        <TextField

          label="Answer Given"

          fullWidth

          multiline

          rows={3}

          margin="normal"

          {...register("answer")}

          error={!!errors.answer}

          helperText={errors.answer?.message}

        />

        <TextField

          label="Valid Answer"

          fullWidth

          multiline

          rows={3}

          margin="normal"

          {...register("validAnswer")}

          error={!!errors.validAnswer}

          helperText={errors.validAnswer?.message}

        />

        <TextField

          select

          label="Status"

          fullWidth

          margin="normal"

          defaultValue={AnswerStatus.TRUE}

          {...register("status")}

          error={!!errors.status}

          helperText={errors.status?.message}

        >

          <MenuItem value={AnswerStatus.TRUE}>
            True
          </MenuItem>

          <MenuItem value={AnswerStatus.FALSE}>
            False
          </MenuItem>

          <MenuItem value={AnswerStatus.PARTIAL}>
            Partially Correct
          </MenuItem>

        </TextField>

        <Button

          type="submit"

          variant="contained"

          fullWidth

          sx={{
            mt:3
          }}

        >

          Submit

        </Button>

      </form>

    </Paper>

  );

}